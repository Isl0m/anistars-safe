const START_TIMEOUT_MS = 15_000;

export const BOOT_READY_EVENT = "app-boot-ready";

export const bootRecoveryScript = `
(function () {
  var KEY = "app-boot-retried";
  var finished = false;
  var panel = null;

  var showPanel = function () {
    if (panel || !document.documentElement) return;
    panel = document.createElement("div");
    panel.setAttribute("role", "alert");
    panel.style.cssText =
      "position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:system-ui,sans-serif;background:#020817;color:#f8fafc";

    var title = document.createElement("div");
    title.textContent = "Не загрузилось";
    title.style.cssText = "font-size:18px;font-weight:600";

    var text = document.createElement("div");
    text.textContent =
      "Проверьте интернет или VPN и попробуйте ещё раз." +
      (/Android/i.test(navigator.userAgent)
        ? " Если не помогает, обновите Android System WebView."
        : "");
    text.style.cssText =
      "margin:8px 0 20px;max-width:300px;font-size:14px;line-height:1.4;opacity:.7";

    var button = document.createElement("button");
    button.type = "button";
    button.textContent = "Обновить";
    button.style.cssText =
      "border:0;border-radius:10px;padding:12px 24px;font-size:15px;font-weight:600;background:#f8fafc;color:#0f172a";
    button.onclick = function () {
      location.reload();
    };

    panel.appendChild(title);
    panel.appendChild(text);
    panel.appendChild(button);
    document.documentElement.appendChild(panel);
  };

  var recover = function () {
    if (finished) return;
    var canRetry = false;
    try {
      canRetry = !sessionStorage.getItem(KEY);
      if (canRetry) sessionStorage.setItem(KEY, "1");
    } catch (e) {}
    if (canRetry) location.reload();
    else showPanel();
  };

  var timer = setTimeout(recover, ${START_TIMEOUT_MS});

  var onError = function (event) {
    var el = event.target;
    if (el && el.tagName === "SCRIPT" && /\\/_next\\/static\\//.test(el.src)) {
      recover();
    }
  };
  window.addEventListener("error", onError, true);

  window.addEventListener(
    "${BOOT_READY_EVENT}",
    function () {
      finished = true;
      clearTimeout(timer);
      window.removeEventListener("error", onError, true);
      if (panel) panel.remove();
      try {
        sessionStorage.removeItem(KEY);
      } catch (e) {}
    },
    { once: true }
  );
})();
`;
