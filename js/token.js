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
