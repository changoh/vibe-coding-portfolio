(function () {
  var track = document.getElementById("ticker-track");
  var marquee = track && track.parentElement;
  if (!track || !marquee || !marquee.classList.contains("ticker__marquee")) return;

  var clone = track.cloneNode(true);
  clone.removeAttribute("id");
  clone.setAttribute("aria-hidden", "true");
  marquee.appendChild(clone);
})();
