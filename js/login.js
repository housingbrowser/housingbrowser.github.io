function loginDiscord() {
  window.location.href =
    "https://discord.com/oauth2/authorize?client_id=1576042342249529384&response_type=code&scope=identify&redirect_uri=https%3A%2F%2Fhost1.creepernet.qzz.io%2Fc8ee103f%2Fapi%2Fauth%2Fcallback";
}


// Plan
// 1.) If the user has a token check if it is real / expired
// 2.) If the token is not correct delete the token from the storage.

async function autoLogin() {
  console.log("autoLogin Ran");
  const token = localStorage.getItem("token");
  if (!token) return null; // Prevent it from crashing when an new user or guest enters the page.

  const response = await fetch("https://host1.creepernet.qzz.io/c8ee103f/api/me", {
    headers: { Authorization: "Bearer " + token },
  }); // If the user has a token who does it belong to?

  if (response.status == 401) {
    localStorage.removeItem("token");
    return null;
  } // If the token isn't correct delete it.
  return response.json();
}

async function attemptLogin() {
  console.log("attemptLogin Ran");
  const login = await autoLogin();
  if (login) {
    window.location.href='/homepage/';
  }
}

window.attemptLogin = attemptLogin;
window.loginDiscord = loginDiscord;


attemptLogin();
