(function () {
  var els = document.querySelectorAll(".js-timer");
  if (!els.length) return;
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var msk = new Date(Date.now() + 3 * 3600 * 1000);  // Москва = UTC+3, без перехода на летнее
    var left = 86400 - (msk.getUTCHours() * 3600 + msk.getUTCMinutes() * 60 + msk.getUTCSeconds());
    var text = pad(Math.floor(left / 3600)) + ":" + pad(Math.floor(left % 3600 / 60)) + ":" + pad(left % 60);
    for (var i = 0; i < els.length; i++) els[i].textContent = text;
  }
  tick();
  setInterval(tick, 1000);
})();
