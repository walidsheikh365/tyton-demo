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
    toast(el.tagName === "A" && el.getAttribute("data-off") !== "app" ? "This page isn't in the preview. Try another." : "This works in the real app. Nothing is saved in the preview.");
  }, true);
  document.addEventListener("submit", function (e) { e.preventDefault(); toast("This works in the real app. Nothing is saved in the preview."); }, true);
})();
