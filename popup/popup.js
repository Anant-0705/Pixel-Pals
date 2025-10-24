chrome.storage.local.get(["collection", "leaderboard", "toyCollection"], (result) => {
  const collection = result.collection || {};
  const leaderboard = result.leaderboard || {};
  const toyCollection = result.toyCollection || {};
  const collectionContainer = document.getElementById("collection");
  const leaderboardContainer = document.getElementById("leaderboard");
  const toyCollectionContainer = document.getElementById("toyCollection");

  // Show collection counts by rarity
  Object.entries(collection).forEach(([rarity, count]) => {
    const div = document.createElement("div");
    div.textContent = `${rarity}: ${count}`;
    div.className = "rarity-item";
    collectionContainer.appendChild(div);
  });

  // Show individual toy collection
  for (let i = 1; i <= 13; i++) {
    const toyName = `Pixelpal ${i}`;
    const count = toyCollection[toyName] || 0;
    const div = document.createElement("div");
    div.className = "toy-item";
    div.innerHTML = `
      <img src="../images/pixelpal${i}.png" alt="${toyName}" style="width: 30px; height: 30px; vertical-align: middle; margin-right: 8px;">
      <span>${toyName}: ${count}</span>
    `;
    toyCollectionContainer.appendChild(div);
  }

  // Sort leaderboard by highest caught
  const sortedLeaderboard = Object.entries(leaderboard).sort((a, b) => b[1] - a[1]);

  // Show leaderboard (top 5)
  sortedLeaderboard.slice(0, 5).forEach(([labubu, count]) => {
    const div = document.createElement("div");
    div.textContent = `${labubu}: ${count}`;
    div.className = "leaderboard-item";
    leaderboardContainer.appendChild(div);
  });
});
