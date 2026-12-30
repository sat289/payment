export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*", // Replace * with your live domain in production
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

    const ORDER_TTL_MS = 5 * 60 * 1000; // 5 minutes

    // 1. CREATE ORDER (POST /create-order)
    if (url.pathname === "/create-order" && request.method === "POST") {
      const { merchant_key, amount, redirect_url } = await request.json();
      const baseAmount = Number(amount);
      if (!merchant_key || !Number.isFinite(baseAmount) || baseAmount <= 0 || baseAmount > 100000) {
        return json({ error: "Invalid merchant_key or amount" }, 400);
      }

      const merchant = await db(`public_merchants/${merchant_key}`);
      if (!merchant || !merchant.upi_id) {
        return json({ error: "Merchant not found" }, 404);
      }

      const orders = (await db("orders")) || {};
      const now = Date.now();
      const activeAmounts = new Set(
        Object.values(orders)
          .filter(
            (o) =>
              o &&
              o.merchant_key === merchant_key &&
              (o.status === "PENDING" || o.status === "UTR_SUBMITTED") &&
              now - o.created_at < ORDER_TTL_MS
          )
          .map((o) => Number(o.amount).toFixed(2))
      );

      let exactAmount = baseAmount.toFixed(2);
      for (let p = 1; p <= 99; p++) {
        const candidate = (baseAmount + p / 100).toFixed(2);
        if (!activeAmounts.has(candidate)) {
          exactAmount = candidate;
          break;
        }
      }

      const orderId = "STP" + now + Math.floor(10 + Math.random() * 89);
      const orderRecord = {
        order_id: orderId,
        uid: merchant.uid || "",
        merchant_key,
        store_name: merchant.store_name || "ST Pay Merchant",
        upi_id: merchant.upi_id,
        amount: exactAmount,
        status: "PENDING",
        utr: "",
        redirect_url: redirect_url || "",
        created_at: now,
        expires_at: now + ORDER_TTL_MS,
      };

      await db(`orders/${orderId}`, "PUT", orderRecord);

      return json({
        order_id: orderId,
        amount: exactAmount,
        store_name: orderRecord.store_name,
        upi_id: orderRecord.upi_id,
        redirect_url: orderRecord.redirect_url,
        expires_at: orderRecord.expires_at,
        status: "PENDING",
      });
    }

    // 2. CHECK ORDER STATUS (GET /order-status?id=STP...)
    if (url.pathname === "/order-status" && request.method === "GET") {
      const id = url.searchParams.get("id");
      if (!id) return json({ error: "Missing order id" }, 400);

      const order = await db(`orders/${id}`);
      if (!order) return json({ error: "Order not found" }, 404);

      if (order.status === "PENDING" && Date.now() > (order.expires_at || order.created_at + ORDER_TTL_MS)) {
        await db(`orders/${id}`, "PATCH", { status: "EXPIRED" });
        order.status = "EXPIRED";
      }

      return json({
        order_id: order.order_id,
        status: order.status,
        amount: order.amount,
        store_name: order.store_name,
        upi_id: order.upi_id,
        utr: order.utr || "",
        redirect_url: order.redirect_url || "",
      });
    }

    // 3. SUBMIT 12-DIGIT UTR (POST /submit-utr) — Marks UTR_SUBMITTED, NEVER self-approves PAID
    if (url.pathname === "/submit-utr" && request.method === "POST") {
      const { order_id, utr } = await request.json();
      const cleanUtr = String(utr || "").trim();
      if (!order_id || !/^\d{12}$/.test(cleanUtr)) {
        return json({ error: "Valid order_id and 12-digit numeric UTR are required." }, 400);
      }

      const order = await db(`orders/${order_id}`);
      if (!order) return json({ error: "Order not found" }, 404);
      if (order.status === "PAID") return json({ status: "PAID", utr: order.utr });
      if (order.status === "EXPIRED") return json({ error: "Order has expired" }, 400);

      const existingUtr = await db(`used_utrs/${cleanUtr}`);
      if (existingUtr) {
        return json({ error: "This UTR has already been used for another order." }, 409);
      }

      await db(`orders/${order_id}`, "PATCH", {
        status: "UTR_SUBMITTED",
        utr: cleanUtr,
        utr_submitted_at: Date.now(),
      });

      return json({ status: "UTR_SUBMITTED", order_id, utr: cleanUtr });
    }

    // 4. AUTO-VERIFY WEBHOOK (POST /verify-webhook) — Called by MacroDroid / Email Worker
    if (url.pathname === "/verify-webhook" && request.method === "POST") {
      const { webhook_token, text } = await request.json();
      if (!webhook_token || !text) return json({ error: "Missing webhook_token or text" }, 400);

      const merchants = (await db("merchants")) || {};
      const merchant = Object.values(merchants).find((m) => m && m.webhook_token === webhook_token);
      if (!merchant) return json({ error: "Unauthorized webhook token" }, 401);

      const amtMatch = text.match(/(?:₹|Rs\.?|INR)\s*(\d+(?:\.\d{1,2})?)/i);
      if (!amtMatch) return json({ matched: false, reason: "No amount found in notification" });

      const paidAmount = Number(amtMatch[1]).toFixed(2);
      const utrMatch = text.match(/\b(\d{12})\b/);
      const detectedUtr = utrMatch ? utrMatch[1] : "";

      if (detectedUtr) {
        const alreadyUsed = await db(`used_utrs/${detectedUtr}`);
        if (alreadyUsed) return json({ matched: false, reason: "Duplicate UTR ignored" });
      }

      const orders = (await db("orders")) || {};
      const now = Date.now();

      const match = Object.values(orders).find(
        (o) =>
          o &&
          o.merchant_key === merchant.merchant_key &&
          (o.status === "PENDING" || o.status === "UTR_SUBMITTED") &&
          Number(o.amount).toFixed(2) === paidAmount &&
          now - o.created_at < 10 * 60 * 1000
      );

      if (match) {
        const finalUtr = detectedUtr || match.utr || "AUTO_VERIFIED";
        if (/^\d{12}$/.test(finalUtr)) {
          await db(`used_utrs/${finalUtr}`, "PUT", { order_id: match.order_id, verified_at: now });
        }
        await db(`orders/${match.order_id}`, "PATCH", {
          status: "PAID",
          utr: finalUtr,
          paid_at: now,
        });
        return json({ matched: true, order_id: match.order_id, utr: finalUtr });
      }

      return json({ matched: false, reason: "No matching active order for ₹" + paidAmount });
    }

    return json({ error: "Not found" }, 404);
  },
};
