/* GW Plastering: cookie consent + Google tag (Consent Mode v2).
   The Google tag always loads, but with all storage DENIED by default, so no
   cookies are set until the visitor clicks "Accept". While denied, Google only
   receives cookie-free pings, which lets Google Ads count and model enquiries
   from ads. Clicking "Accept" switches cookies on. */
(function () {
  var GA_ID = "G-7J9VB1GTZK";
  var ADS_ID = "AW-18529385412";
  var KEY = "gwCookieConsent";

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  var DENIED = { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  var GRANTED = { ad_storage: "granted", analytics_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" };
  DENIED.wait_for_update = 500;
  gtag("consent", "default", DENIED);
  gtag("set", "ads_data_redaction", true);
  gtag("set", "url_passthrough", true);
  if (choice === "accepted") gtag("consent", "update", GRANTED);
  gtag("js", new Date());
  gtag("config", GA_ID);
  gtag("config", ADS_ID);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  function grant() { gtag("consent", "update", GRANTED); }

  function injectStyles() {
    var css =
      "#gw-cc{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;" +
      "background:#161310;border:1px solid rgba(200,154,78,.32);border-radius:12px;" +
      "box-shadow:0 8px 30px rgba(0,0,0,.5);color:#f0ebe2;padding:16px 18px;" +
      "font-family:'Archivo',system-ui,sans-serif;font-size:14px;line-height:1.5;" +
      "display:none;max-width:760px;margin:0 auto}" +
      "#gw-cc.show{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;justify-content:space-between}" +
      "#gw-cc p{margin:0;flex:1 1 320px;min-width:240px}" +
      "#gw-cc a{color:#e6c178}" +
      "#gw-cc .gw-cc-btns{display:flex;gap:10px;flex:0 0 auto}" +
      "#gw-cc button{cursor:pointer;border:none;border-radius:8px;padding:10px 18px;" +
      "font-weight:700;font-size:13px;font-family:inherit;letter-spacing:.02em}" +
      "#gw-cc .gw-cc-accept{background:linear-gradient(120deg,#9a7434,#c89a4e 60%,#e6c178);color:#171206}" +
      "#gw-cc .gw-cc-decline{background:transparent;border:1px solid rgba(200,154,78,.45);color:#f0ebe2}" +
      "@media(max-width:600px){#gw-cc{bottom:76px}}"; // clear the call/WhatsApp bar
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
  }

  function showBanner() {
    injectStyles();
    var bar = document.createElement("div");
    bar.id = "gw-cc";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Cookie notice");
    bar.innerHTML =
      "<p>We use cookies to see how visitors use the site and whether our ads work (Google Analytics and Google Ads). " +
      "Nothing is set unless you accept. <a href=\"/privacy\">Privacy &amp; cookies</a></p>" +
      "<div class=\"gw-cc-btns\">" +
      "<button class=\"gw-cc-decline\" type=\"button\">Decline</button>" +
      "<button class=\"gw-cc-accept\" type=\"button\">Accept</button>" +
      "</div>";
    document.body.appendChild(bar);
    requestAnimationFrame(function () { bar.classList.add("show"); });

    bar.querySelector(".gw-cc-accept").addEventListener("click", function () {
      try { localStorage.setItem(KEY, "accepted"); } catch (e) {}
      bar.remove();
      grant();
    });
    bar.querySelector(".gw-cc-decline").addEventListener("click", function () {
      try { localStorage.setItem(KEY, "declined"); } catch (e) {}
      bar.remove();
    });
  }

  /* Lead tracking: every tap on a call or WhatsApp link is sent to GA4
     as "call_click" / "whatsapp_click" / "email_click" (cookie-free unless accepted).
     Mark both as Key events in GA4, then import them into Google Ads. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || typeof window.gtag !== "function") return;
    var href = a.getAttribute("href") || "";
    var name = href.indexOf("tel:") === 0 ? "call_click"
             : /wa\.me|whatsapp/.test(href) ? "whatsapp_click"
             : href.indexOf("mailto:") === 0 ? "email_click" : null;
    if (!name) return;
    gtag("event", name, { link_url: href, page_path: location.pathname, transport_type: "beacon" });
    // Google Ads lead conversion ("Request quote")
    gtag("event", "conversion", { send_to: "AW-18529385412/NZLsCM37lqcdEMT3v4NF", value: 1.0, currency: "GBP", transport_type: "beacon" });
  }, true);

  if (choice !== "accepted" && choice !== "declined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", showBanner);
    } else {
      showBanner();
    }
  }
})();
