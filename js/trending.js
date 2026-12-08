import { setMinecraftColors } from './color.js';

let page = 0;
const button = document.getElementById("loadmore");


async function getMinecraftUsername(uuid) {
  uuid = uuid.replace(/-/g, "");

  try {
      const response = await fetch(
          `https://mc-api.io/name/${uuid}`
      );

      if (!response.ok) return "??";

      const data = await response.json();
      return data.name;
  } catch {
      return "Unknown Player";
  }
}

function fetchTrending() {
  // Define Variables
  button.style.backgroundImage = "url('https://housingbrowser.github.io/assets/buttons/load/bdown.png')";

  // Actual Function
  fetch(`https://host1.creepernet.qzz.io/c8ee103f/api/trending?&page=${page}&limit=10`)
    .then(response => response.json())
    // Process the Data
    .then(data => {
      const grid = document.getElementById("grid");

      for (const [index, h] of data.houses.entries()) { // Animation Line (Add to other pages gtg)
        const box = document.createElement("div");
          box.className = "house";
          box.style.animationDelay = `${index * 45}ms`; // Animation Line (Add to other pages gtg)
          
        // House Name
        const housename = document.createElement("div");
        housename.className = "housename";
        setMinecraftColors(housename, h.name)

        // Owner
        const owner = document.createElement("div");
        owner.className = "owner";
        owner.textContent = "Fetching Data";

        getMinecraftUsername(h.owner_uuid).then(username => {
          owner.textContent = "/visit " + username;
        });


        // Owner Skin
        const houseskin = document.createElement("img");
        // NOTE TO SELF: Don't Declare changes to a variables constant using const lol
        houseskin.src = `https://render.crafty.gg/3d/bust/${h.owner_uuid}`;
        houseskin.className = "ownerskin"
        // NOTE TO SELF: When editing CSS details on an image use .style
        houseskin.style.width = "100px"

        box.append(housename, owner);
        box.appendChild(houseskin);
        grid.appendChild(box);
      }
    grid.appendChild(document.getElementById("loadmore"));
    button.style.backgroundImage = "url('https://housingbrowser.github.io/assets/buttons/load/bup.png')";
    page++;
  });
}

window.fetchTrending = fetchTrending;
