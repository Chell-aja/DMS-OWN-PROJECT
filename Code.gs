
function apiRequest(action, year) {

  return new Promise((resolve, reject) => {

    const callbackName =
      "ownCallback_" + Date.now() + "_" +
      Math.floor(Math.random() * 10000);

    const script = document.createElement("script");

    const url = new URL(CONFIG.apiUrl);

    url.searchParams.set("action", action);
    url.searchParams.set("callback", callbackName);

    if (year) {
      url.searchParams.set("year", year);
    }

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("API timeout"));
    }, 15000);

    function cleanup() {
      clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    }

    window[callbackName] = function(data) {
      cleanup();
      resolve(data);
    };

    script.onerror = function() {
      cleanup();
      reject(new Error("Tidak dapat menghubungi Apps Script"));
    };

    script.src = url.toString();

    document.body.appendChild(script);

  });

}
