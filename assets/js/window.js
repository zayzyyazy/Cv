// click a screenshot to open it in a small window on the same page
(function () {
  var box, img, cap, last;
  function close() { box.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); }
  function build() {
    box = document.createElement("div"); box.className = "viewer"; box.hidden = true;
    box.innerHTML = '<div class="viewer-win" role="dialog" aria-modal="true" aria-label="Screenshot"><div class="viewer-bar"><button type="button" aria-label="Close">\u00d7</button></div><div class="viewer-body"><img alt=""></div><p></p></div>';
    document.body.appendChild(box);
    img = box.querySelector("img"); cap = box.querySelector("p");
    box.addEventListener("click", function (e) { if (e.target === box || e.target.tagName === "BUTTON") close(); });
    img.addEventListener("click", function () { box.querySelector(".viewer-body").classList.toggle("zoom"); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("figure > a");
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (!box) build();
    var c = a.parentNode.querySelector("figcaption");
    last = a; img.src = a.href; img.alt = a.querySelector("img").alt; cap.textContent = c ? c.textContent : "";
    box.querySelector(".viewer-body").classList.remove("zoom");
    box.hidden = false; document.body.style.overflow = "hidden"; box.querySelector("button").focus();
  });
})();
