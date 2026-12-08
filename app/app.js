(function () {
  "use strict";

  var playButton = document.getElementById("play");
  var message = document.getElementById("message");

  function showMessage(text) {
    message.textContent = text;
    message.hidden = false;
  }

  // This package is a standalone launcher shell. It deliberately does not
  // open a browser, redirect to the GFN website, or fake a streaming session.
  playButton.addEventListener("click", function () {
    showMessage("The launcher is ready. To stream games, this TV needs NVIDIA's official GeForce NOW TV client.");
  });

  // Samsung TV remote and keyboard navigation.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === "OK" || event.key === "Return" || event.keyCode === 13) {
      if (document.activeElement === playButton) {
        event.preventDefault();
        playButton.click();
      }
    }
  });

  if (window.tizen && window.tizen.tvinputdevice) {
    try {
      ["Return", "Enter", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].forEach(function (key) {
        window.tizen.tvinputdevice.registerKey(key);
      });
    } catch (_) {}
  }

  window.addEventListener("load", function () {
    try { playButton.focus(); } catch (_) {}
  });
}());