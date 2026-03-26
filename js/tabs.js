(function () {
  var buttons = document.querySelectorAll(".earnings-tabs__btn");
  if (!buttons.length) return;

  function activate(btn) {
    var panelId = btn.getAttribute("data-panel");
    var panel = panelId ? document.getElementById(panelId) : null;

    buttons.forEach(function (b) {
      var active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".earnings-panels").forEach(function (p) {
      var show = panel && p.id === panelId;
      p.hidden = !show;
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activate(btn);
    });
  });
})();
