(function () {
  var timer;
  function toast(text) {
    var t = document.getElementById("demo-toast");
    if (!t) { t = document.createElement("div"); t.id = "demo-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = text;
    t.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(function () { t.hidden = true; }, 2600);
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("a, button, input[type=submit]");
    if (!el) return;
    if (el.hasAttribute("popovertarget")) return;
    var go = el.getAttribute("data-go");
    if (go) { e.preventDefault(); location.href = go; return; }
    if (el.tagName === "A" && !el.hasAttribute("data-off")) return;
    e.preventDefault();
    if (el.form && el.form.hasAttribute("data-get") && el.type === "submit") { follow(el.form); return; }
    toast(el.getAttribute("data-off") === "early" ? "The data doesn't go back any further." : el.tagName === "A" && el.getAttribute("data-off") !== "app" ? "The preview only has a sample of records. Try another." : "This works in the real app. Nothing is saved in the preview.");
  }, true);
  // Forms that only choose what to look at lead to the page that was saved for that choice.
  function follow(form) {
    if (form.reportValidity && !form.reportValidity()) return;
    var go = function () {
      var q = [];
      new FormData(form).forEach(function (v, k) { if (v !== "") q.push([k, String(v)]); });
      if (q.some(function (x) { return x[0] === "id"; })) q = q.filter(function (x) { return ["tab", "page", "id", "edit", "copy", "report", "go"].indexOf(x[0]) >= 0; });
      q.sort(function (a, b) { return (a[0] + a[1]).localeCompare(b[0] + b[1]); });
      var to = window.FORMS[form.getAttribute("data-get") + (q.length ? "?" + new URLSearchParams(q) : "")];
      if (to) location.href = to; else toast("The preview only has some choices here. Try one from the lists, or what was filled in.");
    };
    if (window.FORMS) return go();
    var s = document.createElement("script");
    s.src = "../assets/forms-" + location.pathname.split("/").slice(-2)[0] + ".js";
    s.onload = go;
    document.head.appendChild(s);
  }
  document.addEventListener("change", function (e) {
    var f = e.target.form;
    if (e.target.name === "distributorId" && f && f.hasAttribute("data-get") && e.target.value) { var s = f.querySelector("input[name=store]"); if (s) s.value = ""; follow(f); }
  });
  document.addEventListener("submit", function (e) { e.preventDefault(); if (e.target.hasAttribute("data-get")) return follow(e.target); toast("This works in the real app. Nothing is saved in the preview."); }, true);
})();
