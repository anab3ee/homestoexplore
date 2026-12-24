// Loads the Jotform contact form (CAPTCHA-protected) and passes the community and page the visitor came from.
(function () {
  var f = document.getElementById("JotFormIFrame-263575703859269");
  if (!f) return;
  var q = new URLSearchParams(location.search);
  var labels = { "halton-hills": "Halton Hills (Georgetown)", "georgetown": "Halton Hills (Georgetown)", "acton": "Acton", "glen-williams": "Glen Williams", "milton": "Milton", "oakville": "Oakville", "burlington": "Burlington", "not-sure": "Not sure yet" };
  var p = new URLSearchParams();
  var c = labels[(q.get("community") || "").toLowerCase()];
  if (c) p.set("community", c);
  var from = q.get("from");
  if (!from && document.referrer) { try { var r = new URL(document.referrer); if (r.host === location.host) from = r.pathname; } catch (e) {} }
  if (from) p.set("page", from.slice(0, 200));
  if ([...p].length) f.src = f.src + "?" + p.toString();
  window.addEventListener("message", function (e) {
    if (e.origin.indexOf("jotform") === -1 || typeof e.data !== "string") return;
    var parts = e.data.split(":");
    if (parts[0] === "setHeight" && parts[2] === "263575703859269") f.style.height = parseInt(parts[1], 10) + 20 + "px";
    if (e.data.indexOf("submission-completed") !== -1 && window.gtag) window.gtag("event", "generate_lead", { form: "homestoexplore_contact" });
  });
})();
