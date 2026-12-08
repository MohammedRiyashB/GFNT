(function () {
  "use strict";
  var gfnUrl = "https://play.geforcenow.com/";
  var checksEl = document.getElementById("checks");
  var overallEl = document.getElementById("overall");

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
  document.getElementById("run-check").addEventListener("click", runChecks);
  document.getElementById("open-gfn").addEventListener("click", function () {
    window.location.href = gfnUrl;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && document.activeElement && document.activeElement.tagName !== "BUTTON") {
      var button = document.getElementById("run-check");
      if (button) button.focus();
    }
  });
  if (window.tizen && window.tizen.tvinputdevice) {
    try {
      ["Return", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop"].forEach(function (key) {
        window.tizen.tvinputdevice.registerKey(key);
      });
    } catch (_) {}
  }
}());