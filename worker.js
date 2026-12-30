export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    const db = async (path, method = "GET", body = null) => {
      const res = await fetch(`${env.FIREBASE_DB_URL}/${path}.json?auth=${env.FIREBASE_SECRET}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : null,
      });
      return res.json();
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: { ...cors, "Content-Type": "application/json" },
      });

    if (url.pathname === "/create-order" && request.method === "POST") {
      const { merchant_key, amount, redirect_url } = await request.json();
      if (!merchant_key || !amount || amount <= 0) return json({ error: "Invalid request" }, 400);

      const merchant = await db(`public_merchants/${merchant_key}`);
      if (!merchant) return json({ error: "Invalid merchant key" }, 404);

      const orders = (await db("orders")) || {};
      const now = Date.now();
      const activeAmounts = new Set(
        Object.values(orders)
          .filter((o) => o.merchant_key === merchant_key && o.status === "PENDING" && now - o.created_at < 300000)
          .map((o) => Number(o.amount).toFixed(2))
      );

      let exactAmount = Number(amount).toFixed(2);
      for (let p = 1; p <= 99; p++) {
        const candidate = (Number(amount) + p / 100).toFixed(2);
        if (!activeAmounts.has(candidate)) {
          exactAmount = candidate;
          break;
        }
      }

      const orderId = "STP" + now + Math.floor(10 + Math.random() * 89);
      await db(`orders/${orderId}`, "PUT", {
        order_id: orderId,
        merchant_key,
        store_name: merchant.store_name,
        upi_id: merchant.upi_id,
        amount: exactAmount,
        status: "PENDING",
        redirect_url: redirect_url || "",
        created_at: now,
      });

      return json({ order_id: orderId, amount: exactAmount });
    }

    if (url.pathname === "/verify-webhook" && request.method === "POST") {
      const { webhook_token, text } = await request.json();
      if (!webhook_token || !text) return json({ error: "Missing fields" }, 400);

      const merchants = (await db("merchants")) || {};
      const merchant = Object.values(merchants).find((m) => m.webhook_token === webhook_token);
      if (!merchant) return json({ error: "Unauthorized" }, 401);

      const amtMatch = text.match(/(?:₹|Rs\.?|INR)\s*(\d+(?:\.\d{1,2})?)/i);
      if (!amtMatch) return json({ matched: false, reason: "No amount found" });

      const paidAmount = Number(amtMatch[1]).toFixed(2);
      const utrMatch = text.match(/\b(\d{12})\b/);
      const orders = (await db("orders")) || {};
      const now = Date.now();

      const match = Object.values(orders).find(
        (o) =>
          o.merchant_key === merchant.merchant_key &&
          o.status === "PENDING" &&
          Number(o.amount).toFixed(2) === paidAmount &&
          now - o.created_at < 300000
      );

      if (match) {
        await db(`orders/${match.order_id}`, "PATCH", {
          status: "PAID",
          utr: utrMatch ? utrMatch[1] : "AUTO_VERIFIED",
          paid_at: now,
        });
        return json({ matched: true, order_id: match.order_id });
      }
      return json({ matched: false });
    }

    return json({ error: "Not found" }, 404);
  },
};
