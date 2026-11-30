// Copy button: copies the code box on the page to the clipboard.
document.querySelectorAll(".copy-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var box = document.getElementById(btn.dataset.target);
    var text = box.value;

    function done() {
      btn.textContent = "✓ Copied!";
      btn.classList.add("copied");
      setTimeout(function () {
        btn.textContent = "Copy Code";
        btn.classList.remove("copied");
      }, 2000);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }

    function fallback() {
      box.focus();
      box.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { btn.textContent = "Press Ctrl+C"; }
    }
  });
});

// Clicking inside the code box selects all of it (backup for Ctrl+C).
document.querySelectorAll("textarea.code").forEach(function (box) {
  box.addEventListener("focus", function () { box.select(); });
});
