import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getDatabase,
  ref,
  get,
  set,
  update,
  onValue,
  query,
  orderByChild,
  equalTo
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Your exact Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyCxXAss0pGa2sAimeG78kNAtdzuaB08PdM",
  authDomain: "st-developer-d5f35.firebaseapp.com",
  databaseURL: "https://st-developer-d5f35-default-rtdb.firebaseio.com",
  projectId: "st-developer-d5f35",
  storageBucket: "st-developer-d5f35.firebasestorage.app",
  messagingSenderId: "998152629215",
  appId: "1:998152629215:web:21016f681b094da609326a",
  measurementId: "G-0YW8YHJ692"
};

export const app = initializeApp(firebaseConfig);
try { getAnalytics(app); } catch (_) {}
export const auth = getAuth(app);
export const db = getDatabase(app);
export { ref, get, set, update, onValue, query, orderByChild, equalTo, onAuthStateChanged, signOut };

// Brand-accurate UPI App Registry with real deep links and crisp SVG logos
export const UPI_APPS = [
  {
    id: "phonepe",
    name: "PhonePe",
    scheme: "phonepe://pay?",
    color: "#5F259F",
    svg: `<svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#5F259F"/><path d="M23.5 11H15.2C13.6 11 12.5 12 12.5 13.4C12.5 14.3 13 15 14 15.3L16 15.9V24.5C16 25.3 16.7 26 17.5 26H19.5C20.3 26 21 25.3 21 24.5V16H23.5C24.3 16 25 15.3 25 14.5V12.5C25 11.7 24.3 11 23.5 11Z" fill="#FFFFFF"/></svg>`
  },
  {
    id: "gpay",
    name: "Google Pay",
    scheme: "tez://upi/pay?",
    color: "#1A73E8",
    svg: `<svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#FFFFFF"/><path d="M26.8 18.2C26.8 17.5 26.7 16.8 26.6 16.2H18V19.9H22.9C22.7 21 22 22 21 22.7V25.1H24C25.8 23.5 26.8 21.1 26.8 18.2Z" fill="#4285F4"/><path d="M18 27.2C20.5 27.2 22.6 26.4 24 25.1L21 22.7C20.2 23.3 19.2 23.6 18 23.6C15.6 23.6 13.6 22 12.9 19.8H9.8V22.2C11.3 25.2 14.4 27.2 18 27.2Z" fill="#34A853"/><path d="M12.9 19.8C12.7 19.2 12.6 18.6 12.6 18C12.6 17.4 12.7 16.8 12.9 16.2V13.8H9.8C9.1 15.1 8.8 16.5 8.8 18C8.8 19.5 9.1 20.9 9.8 22.2L12.9 19.8Z" fill="#FBBC05"/><path d="M18 12.4C19.4 12.4 20.6 12.9 21.5 13.8L24.1 11.2C22.5 9.7 20.5 8.8 18 8.8C14.4 8.8 11.3 10.8 9.8 13.8L12.9 16.2C13.6 14 15.6 12.4 18 12.4Z" fill="#EA4335"/></svg>`
  },
  {
    id: "paytm",
    name: "Paytm",
    scheme: "paytmmp://pay?",
    color: "#00BAF2",
    svg: `<svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#002970"/><path d="M8 14H13.5C15.4 14 16.8 15.2 16.8 17C16.8 18.8 15.4 20 13.5 20H11V23H8V14ZM11 16.4V17.7H13.1C13.6 17.7 14 17.4 14 17C14 16.7 13.6 16.4 13.1 16.4H11Z" fill="#FFFFFF"/><path d="M18.5 14H28V16.8H24.7V23H21.7V16.8H18.5V14Z" fill="#00BAF2"/></svg>`
  },
  {
    id: "fampay",
    name: "FamPay",
    scheme: "upi://pay?",
    color: "#FACC15",
    svg: `<svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#181818"/><path d="M11 11H25V15H15.5V17.5H23V21H15.5V26H11V11Z" fill="#FACC15"/></svg>`
  },
  {
    id: "bhim",
    name: "BHIM UPI",
    scheme: "upi://pay?",
    color: "#F97316",
    svg: `<svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#FFFFFF"/><path d="M15 9L23 18L15 27L17.5 18L15 9Z" fill="#F97316"/><path d="M19.5 9L27.5 18L19.5 27L22 18L19.5 9Z" fill="#16A34A"/></svg>`
  },
  {
    id: "cred",
    name: "CRED Pay",
    scheme: "credpay://upi/pay?",
    color: "#111111",
    svg: `<svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#0F0F0F"/><path d="M12 11H24V22L18 26L12 22V11Z" stroke="#FFFFFF" stroke-width="2.2"/><path d="M15 15H21M15 19H19" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`
  },
  {
    id: "amazonpay",
    name: "Amazon Pay",
    scheme: "amazonpay://upi/pay?",
    color: "#FF9900",
    svg: `<svg width="28" height="28" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#232F3E"/><path d="M10 21C14.5 24 21.5 24 26 20.5" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round"/><path d="M23.5 19.5L27 20.2L25.5 23.5" stroke="#FF9900" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  }
];

export function showToast(msg) {
  let t = document.getElementById("stToast");
  if (!t) {
    t = document.createElement("div");
    t.id = "stToast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__stToastTimer);
  window.__stToastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

// Theme Manager (Default: obsidian)
export function applyTheme(theme) {
  const valid = ["obsidian", "light", "slate", "emerald"];
  const chosen = valid.includes(theme) ? theme : "obsidian";
  document.documentElement.setAttribute("data-theme", chosen);
  localStorage.setItem("stpay_theme", chosen);
  document.querySelectorAll(".theme-chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.theme === chosen ? "true" : "false");
  });
}

// Inject Shared Floating Nav, 3-Line Categorized Drawer & In-Page Auth Modal
export function initSharedChrome(currentPage) {
  applyTheme(localStorage.getItem("stpay_theme") || "obsidian");

  const navHtml = `
    <a href="#main-content" class="skip-link">Skip to content</a>
    <header class="nav-wrap">
      <nav class="nav-pill" aria-label="Main navigation">
        <a href="./index.html" class="brand-link">
          <img src="./favicon.svg" alt="ST Pay logo" width="24" height="24" style="border-radius:6px;" />
          <span>ST Pay</span>
        </a>
        <div class="nav-links">
          <a href="./index.html" class="nav-link" ${currentPage === "home" ? 'aria-current="page"' : ""}>Overview</a>
          <a href="./guide.html" class="nav-link" ${currentPage === "guide" ? 'aria-current="page"' : ""}>How to link</a>
          <a href="./pay.html?demo=1&amt=199" class="nav-link" ${currentPage === "pay" ? 'aria-current="page"' : ""}>Live checkout</a>
          <a href="./dashboard.html" class="nav-link" ${currentPage === "dashboard" ? 'aria-current="page"' : ""}>Dashboard</a>
        </div>
        <div class="nav-actions">
          <button id="navAuthBtn" class="btn btn-primary btn-sm" type="button">Sign in</button>
          <button id="menuToggleBtn" class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawerPanel">
            <span class="menu-line"></span>
            <span class="menu-line"></span>
            <span class="menu-line"></span>
          </button>
        </div>
      </nav>
    </header>

    <div id="drawerScrim" class="drawer-scrim"></div>
    <aside id="drawerPanel" class="drawer-panel" aria-label="Navigation menu">
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <span class="title-2">Navigation</span>
        <button id="drawerCloseBtn" class="btn btn-secondary btn-sm" type="button">Close</button>
      </div>

      <div class="drawer-item" style="transition-delay:60ms;">
        <div class="caption-3">Gateway</div>
        <a href="./index.html" class="drawer-link"><span>Overview & features</span><span>→</span></a>
        <a href="./pay.html?demo=1&amt=199" class="drawer-link"><span>Live UPI checkout</span><span>→</span></a>
        <a href="./thanks.html?order_id=DEMO1024&amt=199.01&store=ST%20Store&utr=436519820411" class="drawer-link"><span>Sample receipt page</span><span>→</span></a>
      </div>

      <div class="drawer-item" style="transition-delay:120ms;">
        <div class="caption-3">Merchant</div>
        <a href="./dashboard.html" class="drawer-link"><span>Merchant dashboard</span><span>→</span></a>
        <a href="./guide.html" class="drawer-link"><span>How to link & coverage map</span><span>→</span></a>
        <button id="drawerAuthBtn" class="drawer-link" style="width:100%; font-family:inherit; cursor:pointer; font-size:1rem;">
          <span id="drawerAuthLabel">Sign in on this page</span><span>→</span>
        </button>
      </div>

      <div class="drawer-item" style="transition-delay:180ms;">
        <div class="caption-3">Appearance (Default: Obsidian)</div>
        <div class="theme-grid">
          <button class="theme-chip" data-theme="obsidian" type="button"><span class="theme-dot" style="background:#000000;"></span>Obsidian</button>
          <button class="theme-chip" data-theme="light" type="button"><span class="theme-dot" style="background:#FFFFFF;"></span>Light</button>
          <button class="theme-chip" data-theme="slate" type="button"><span class="theme-dot" style="background:#38BDF8;"></span>Slate</button>
          <button class="theme-chip" data-theme="emerald" type="button"><span class="theme-dot" style="background:#34D399;"></span>Emerald</button>
        </div>
      </div>
    </aside>

    <!-- In-Page Smooth Auth Modal (Stays on the exact same page, zero redirects) -->
    <div id="authScrim" class="auth-scrim" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
      <div class="auth-sheet">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div>
            <h2 id="authModalTitle" class="heading-5">Merchant access</h2>
            <p class="caption-1" style="margin:4px 0 0;">Sign in or create an account without leaving this page.</p>
          </div>
          <button id="authCloseBtn" class="btn btn-secondary btn-sm" type="button" aria-label="Close">✕</button>
        </div>

        <div class="auth-tabs" role="tablist">
          <button id="tabSignIn" class="auth-tab active" type="button" role="tab" aria-selected="true">Sign in</button>
          <button id="tabSignUp" class="auth-tab" type="button" role="tab" aria-selected="false">Create account</button>
        </div>

        <form id="inPageAuthForm" novalidate>
          <div id="authNameWrap" class="field" style="display:none;">
            <label for="authName">Merchant or store name</label>
            <input id="authName" class="input" type="text" placeholder="Arjun Digital Studio" autocomplete="name" />
          </div>
          <div class="field">
            <label for="authEmail">Email address</label>
            <input id="authEmail" class="input" type="email" placeholder="you@domain.com" required autocomplete="email" />
          </div>
          <div class="field">
            <label for="authPassword">Password</label>
            <input id="authPassword" class="input" type="password" placeholder="Minimum 6 characters" required autocomplete="current-password" />
          </div>
          <button id="authSubmitBtn" class="btn btn-primary" style="width:100%;" type="submit">Sign in now</button>
          <div id="authInlineMsg" class="inline-msg"></div>
        </form>

        <div style="display:flex; align-items:center; gap:12px; margin:16px 0;">
          <div style="flex:1; height:1px; background:var(--border);"></div>
          <span class="caption-4">or continue instantly</span>
          <div style="flex:1; height:1px; background:var(--border);"></div>
        </div>

        <button id="googlePopupBtn" class="btn btn-secondary" style="width:100%;" type="button">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.3h5.9c-.3 1.4-1.1 2.6-2.3 3.4v2.8h3.7c2.2-2 3.2-5 3.2-8.3z"/><path fill="#34A853" d="M12 23c3 0 5.4-1 7.3-2.6l-3.7-2.8c-1 .7-2.2 1.1-3.6 1.1-2.8 0-5.1-1.9-6-4.4H2.2v2.9C4 20.8 7.7 23 12 23z"/><path fill="#FBBC05" d="M6 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.8H2.2C1.4 8.4 1 10.1 1 12s.4 3.6 1.2 5.2l3.8-2.9z"/><path fill="#EA4335" d="M12 5.3c1.6 0 3 .6 4.2 1.6l3.1-3.1C17.4 2 14.9 1 12 1 7.7 1 4 3.2 2.2 6.8l3.8 2.9c.9-2.5 3.2-4.4 6-4.4z"/></svg>
          Continue with Google popup
        </button>

        <div style="text-align:center; margin-top:12px;">
          <button id="forgotPassBtn" type="button" style="background:none; border:none; color:var(--text-muted); font-size:0.875rem; cursor:pointer; text-decoration:underline;">
            Reset password via email
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("afterbegin", navHtml);

  // Drawer interactions
  const menuBtn = document.getElementById("menuToggleBtn");
  const drawer = document.getElementById("drawerPanel");
  const scrim = document.getElementById("drawerScrim");
  const closeDrawer = () => {
    drawer.classList.remove("open");
    scrim.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
  const openDrawer = () => {
    drawer.classList.add("open");
    scrim.classList.add("open");
    menuBtn.setAttribute("aria-expanded", "true");
  };
  menuBtn.addEventListener("click", () => (drawer.classList.contains("open") ? closeDrawer() : openDrawer()));
  document.getElementById("drawerCloseBtn").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);

  // Theme buttons
  document.querySelectorAll(".theme-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.theme);
      showToast("Theme set to " + btn.textContent.trim());
    });
  });
  applyTheme(localStorage.getItem("stpay_theme") || "obsidian");

  // In-page Auth Modal logic
  const authScrim = document.getElementById("authScrim");
  const navAuthBtn = document.getElementById("navAuthBtn");
  const drawerAuthBtn = document.getElementById("drawerAuthBtn");
  const drawerAuthLabel = document.getElementById("drawerAuthLabel");
  const tabSignIn = document.getElementById("tabSignIn");
  const tabSignUp = document.getElementById("tabSignUp");
  const authNameWrap = document.getElementById("authNameWrap");
  const authSubmitBtn = document.getElementById("authSubmitBtn");
  const authInlineMsg = document.getElementById("authInlineMsg");
  let authMode = "signin";

  const showAuthMsg = (msg, type) => {
    authInlineMsg.textContent = msg;
    authInlineMsg.className = "inline-msg show " + type;
  };

  window.openInPageAuth = (mode = "signin") => {
    closeDrawer();
    authMode = mode;
    setAuthMode(mode);
    authInlineMsg.className = "inline-msg";
    authScrim.classList.add("open");
    setTimeout(() => document.getElementById("authEmail").focus(), 120);
  };

  window.closeInPageAuth = () => {
    authScrim.classList.remove("open");
  };

  const setAuthMode = (mode) => {
    authMode = mode;
    const isUp = mode === "signup";
    tabSignIn.classList.toggle("active", !isUp);
    tabSignUp.classList.toggle("active", isUp);
    tabSignIn.setAttribute("aria-selected", String(!isUp));
    tabSignUp.setAttribute("aria-selected", String(isUp));
    authNameWrap.style.display = isUp ? "block" : "none";
    authSubmitBtn.textContent = isUp ? "Create merchant account" : "Sign in now";
  };

  tabSignIn.addEventListener("click", () => setAuthMode("signin"));
  tabSignUp.addEventListener("click", () => setAuthMode("signup"));
  document.getElementById("authCloseBtn").addEventListener("click", window.closeInPageAuth);
  authScrim.addEventListener("click", (e) => {
    if (e.target === authScrim) window.closeInPageAuth();
  });

  // Email / Password in-page submit
  document.getElementById("inPageAuthForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("authEmail").value.trim();
    const pass = document.getElementById("authPassword").value;
    const name = document.getElementById("authName").value.trim();

    if (!email || !email.includes("@")) return showAuthMsg("Enter a valid email address.", "error");
    if (pass.length < 6) return showAuthMsg("Password must be at least 6 characters.", "error");

    authSubmitBtn.disabled = true;
    authSubmitBtn.textContent = "Please wait...";
    try {
      if (authMode === "signup") {
        const cred = await createUserWithEmailAndPassword(auth, email, pass);
        if (name) await updateProfile(cred.user, { displayName: name });
        showAuthMsg("Account created. You are now signed in.", "success");
      } else {
        await signInWithEmailAndPassword(auth, email, pass);
        showAuthMsg("Signed in successfully.", "success");
      }
      setTimeout(window.closeInPageAuth, 650);
    } catch (err) {
      showAuthMsg(err.message.replace("Firebase: ", ""), "error");
    } finally {
      authSubmitBtn.disabled = false;
      setAuthMode(authMode);
    }
  });

  // Google Popup (never redirects away from current page)
  document.getElementById("googlePopupBtn").addEventListener("click", async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      showToast("Signed in with Google");
      window.closeInPageAuth();
    } catch (err) {
      showAuthMsg(err.message.replace("Firebase: ", ""), "error");
    }
  });

  // Reset password
  document.getElementById("forgotPassBtn").addEventListener("click", async () => {
    const email = document.getElementById("authEmail").value.trim();
    if (!email || !email.includes("@")) return showAuthMsg("Enter your email address first to receive a reset link.", "error");
    try {
      await sendPasswordResetEmail(auth, email);
      showAuthMsg("Password reset link sent to " + email, "success");
    } catch (err) {
      showAuthMsg(err.message.replace("Firebase: ", ""), "error");
    }
  });

  // Sync auth state to header without leaving page
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const label = user.displayName ? user.displayName.split(" ")[0] : user.email.split("@")[0];
      navAuthBtn.textContent = label + " · Sign out";
      navAuthBtn.onclick = async () => {
        await signOut(auth);
        showToast("Signed out");
      };
      drawerAuthLabel.textContent = "Sign out (" + label + ")";
      drawerAuthBtn.onclick = async () => {
        await signOut(auth);
        closeDrawer();
        showToast("Signed out");
      };
    } else {
      navAuthBtn.textContent = "Sign in";
      navAuthBtn.onclick = () => window.openInPageAuth("signin");
      drawerAuthLabel.textContent = "Sign in on this page";
      drawerAuthBtn.onclick = () => window.openInPageAuth("signin");
    }
  });
}

// Scroll Reveal Observer (IntersectionObserver, fires once)
export function initScrollReveals() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

// Word-by-word Tagline Scroll Reveal (throttled via requestAnimationFrame)
export function initTaglineReveal(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="tagline-word">${w}</span>`).join("");
  const spans = Array.from(el.querySelectorAll(".tagline-word"));

  let ticking = false;
  const updateWords = () => {
    ticking = false;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (vh * 0.52)));
    const litCount = Math.floor(progress * spans.length);
    spans.forEach((s, i) => s.classList.toggle("lit", i < litCount));
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateWords);
      }
    },
    { passive: true }
  );
  updateWords();
}

export function renderFooter() {
  const footer = document.getElementById("sharedFooter");
  if (!footer) return;
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="container" style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:24px; align-items:center;">
        <div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
            <img src="./favicon.svg" alt="ST Pay logo" width="22" height="22" style="border-radius:6px;" />
            <span class="title-3">ST Pay</span>
          </div>
          <p class="caption-1" style="margin:0; max-width:420px;">
            Direct UPI payment routing and receipt tool. Funds settle directly into each merchant UPI account with zero platform custody.
          </p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:16px;">
          <a href="./index.html" class="nav-link">Overview</a>
          <a href="./guide.html" class="nav-link">Integration guide</a>
          <a href="./dashboard.html" class="nav-link">Merchant dashboard</a>
          <a href="./sitemap.xml" class="nav-link">Sitemap</a>
        </div>
      </div>
    </footer>
  `;
}
