const params = new URLSearchParams(window.location.hash.slice(1));
const newToken = params.get("token");

if (newToken) {
  // Don't use cookies use local storage because I need it to not get sent to the server
  localStorage.setItem("token", newToken);
  window.location.replace("browse.html");
}

if (localStorage.getItem("token")) {
  window.location.replace("browse.html");
}

function loginDiscord() {
  window.location.href =
    "https://discord.com/oauth2/authorize?client_id=1576042342249529384&response_type=code&scope=identify&redirect_uri=https%3A%2F%2Fhost1.creepernet.qzz.io%2Fc8ee103f%2Fapi%2Fauth%2Fcallback";
}
window.loginDiscord = loginDiscord;
