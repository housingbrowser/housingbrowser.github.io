loginDiscord("https://host1.creepernet.qzz.io/c8ee103f/api/me", {
  headers: { Authorization: "Bearer PASTE_TOKEN_HERE" }
}).then(r => r.json()).then(console.log)
