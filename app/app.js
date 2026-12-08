(function () {
  "use strict";
  var gfnUrl = "https://play.geforcenow.com/";
  var checksEl = document.getElementById("checks");
  var overallEl = document.getElementById("overall");
  var openButton = document.getElementById("open-gfn");
  var checkButton = document.getElementById("run-check");
  var buttons = [openButton, checkButton];
  var activeIndex = 0;

  function supportsH264() {
    try {
      var video = document.createElement("video");
      return !!(video.canPlayType && (video.canPlayType('video/mp4; codecs="avc1.42E01E"') || video.canPlayType("video/mp4")));
    } catch (_) { return false; }
  }
  function runChecks() {
    var tests = [
      ["WebSocket", typeof window.WebSocket === "function"],
      ["WebRTC peer connection", typeof window.RTCPeerConnection === "function"],
      ["Media Source Extensions", !!(window.MediaSource && window.MediaSource.isTypeSupported)],
      ["H.264 video indication", supportsH264()],
      ["Gamepad API", !!navigator.getGamepads],
      ["Fullscreen API", !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)],
      ["Fetch API", typeof window.fetch === "function"],
      ["WebAssembly", typeof window.WebAssembly === "object"]
    ];
    checksEl.innerHTML = "";
    var passed = 0;
    tests.forEach(function (item) {
      if (item[1]) passed++;
      var row = document.createElement("div");
      row.className = "check";
      var name = document.createElement("span");
      name.textContent = item[0];
      var result = document.createElement("strong");
      result.className = item[1] ? "pass" : "fail";
      result.textContent = item[1] ? "AVAILABLE" : "NOT DETECTED";
      row.appendChild(name);
      row.appendChild(result);
      checksEl.appendChild(row);
    });
    overallEl.textContent = passed + " / " + tests.length + " AVAILABLE";
  }
  function focusButton(index) {
    activeIndex = (index + buttons.length) % buttons.length;
    buttons[activeIndex].focus();
  }
  function openGeForceNow() {
    overallEl.textContent = "OPENING GEFORCE NOW…";
    try {
      window.location.assign(gfnUrl);
    } catch (error) {
      window.location.href = gfnUrl;
    }
  }

  checkButton.addEventListener("click", runChecks);
  openButton.addEventListener("click", openGeForceNow);
  buttons.forEach(function (button, index) {
    button.addEventListener("focus", function () { activeIndex = index; });
  });

  // Samsung TV remotes send arrow keys and Enter/Return/OK.
  document.addEventListener("keydown", function (event) {
    var key = event.key;
    if (key === "ArrowRight" || key === "ArrowDown") {
      event.preventDefault();
      focusButton(activeIndex + 1);
    } else if (key === "ArrowLeft" || key === "ArrowUp") {
      event.preventDefault();
      focusButton(activeIndex - 1);
    } else if (key === "Enter" || key === "Return" || key === "OK" || event.keyCode === 13) {
      event.preventDefault();
      buttons[activeIndex].click();
    }
  });

  if (window.tizen && window.tizen.tvinputdevice) {
    try {
      ["Return", "Enter", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "MediaPlayPause"].forEach(function (key) {
        window.tizen.tvinputdevice.registerKey(key);
      });
    } catch (_) {}
  }

  // Run diagnostics automatically and put focus on the main launch action.
  runChecks();
  window.setTimeout(function () { focusButton(0); }, 150);
}());