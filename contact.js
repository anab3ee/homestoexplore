// HomesToExplore.ca contact form -> Zapier workflow -> Lofty lead.
(function () {
  var HOOK = "https://hooks.zapier.com/hooks/catch/14674751/CAsaZzqCOltsHSsrj/";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = form.querySelector(".form-status");
  var params = new URLSearchParams(location.search);
  var pre = params.get("community");
  if (pre && form.community.querySelector('option[value="' + pre + '"]')) form.community.value = pre;
  var started = Date.now();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (Date.now() - started < 2500) { status.textContent = "Thanks! Please try again in a moment."; return; }
    var data = new URLSearchParams(new FormData(form));
    data.set("page", params.get("from") || document.referrer.replace(location.origin, "") || location.pathname);
    if (params.get("test") === "1") data.set("test", "true");
    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.textContent = "Sending…";
    fetch(HOOK, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() })
      .then(function () {
        if (typeof gtag === "function") gtag("event", "generate_lead", { form_name: "contact", community: data.get("community") || "", interest: data.get("interest") || "" });
        form.reset();
        form.querySelectorAll("label, .form-row, .form-note, button").forEach(function (el) { el.hidden = true; });
        status.innerHTML = "<strong>Thank you.</strong> We'll be in touch within one business day. If it's urgent, call <a href=\"tel:+12896705888\">289-670-5888</a>.";
      })
      .catch(function () {
        btn.disabled = false; btn.textContent = "Send";
        status.innerHTML = "Sorry, that didn't go through. Please email <a href=\"mailto:ana@anabastas.ca\">ana@anabastas.ca</a> or call 289-670-5888.";
      });
  });
})();
