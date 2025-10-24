// Track active Pixelpal count
let activePixelpalCount = 0;
const maxActivePixelpal = 1; 

function spawnPixelpal() {

  if (activePixelpalCount >= maxActivePixelpal) {
    return;
  }

  activePixelpalCount++; // Increment active count

  const rarities = [
    { name: "Common", chance: 60 },
    { name: "Rare", chance: 25 },
    { name: "Epic", chance: 10 },
    { name: "Legendary", chance: 5 }
  ];

  // Select rarity based on weighted chance
  let randomChance = Math.random() * 100;
  let selectedRarity;
  for (let rarity of rarities) {
    if (randomChance < rarity.chance) {
      selectedRarity = rarity.name;
      break;
    }
    randomChance -= rarity.chance;
  }

  const randomNumber = Math.floor(Math.random() * 13) + 1;
  const img = document.createElement("img");
  img.src = chrome.runtime.getURL(`images/pixelpal${randomNumber}.png`);
  img.className = "pixelpal";
  img.style.position = "fixed";
  img.style.top = Math.random() * 80 + "%";
  img.style.left = Math.random() * 80 + "%";
  img.style.width = "80px";
  img.style.height = "80px";
  img.style.zIndex = 9999;
  img.style.cursor = "pointer";
  img.style.transition = "transform 0.5s";
  img.style.opacity = "0";
  img.style.transform = "scale(0.3)";

  // Store the disappear timeout so we can clear it if caught
  let disappearTimeout;

  img.addEventListener("click", () => {
    // Clear the disappear timeout to prevent it from running
    if (disappearTimeout) {
      clearTimeout(disappearTimeout);
    }

    // Play catch sound
    const audio = new Audio(chrome.runtime.getURL("sounds/mixkit-video-game-treasure-2066.wav"));
    audio.play();

    // Update collection and leaderboard
    chrome.storage.local.get(["collection", "leaderboard", "toyCollection"], (result) => {
      const collection = result.collection || {};
      const leaderboard = result.leaderboard || {};
      const toyCollection = result.toyCollection || {};

      // Update collection by rarity
      collection[selectedRarity] = (collection[selectedRarity] || 0) + 1;

      // Update leaderboard (track by image)
      leaderboard[`Pixelpal ${randomNumber}`] = (leaderboard[`Pixelpal ${randomNumber}`] || 0) + 1;

      // Update individual toy collection
      toyCollection[`Pixelpal ${randomNumber}`] = (toyCollection[`Pixelpal ${randomNumber}`] || 0) + 1;

      chrome.storage.local.set({ collection, leaderboard, toyCollection });
    });

    img.remove();
    activePixelpalCount = Math.max(0, activePixelpalCount - 1); // Decrement when caught (with safety check)
    
    // Schedule next Pixelpal to spawn after 5 minutes
    const nextSpawnDelay = 5 * 60 * 1000; // 5 minutes in milliseconds
    const nextSpawnTime = new Date(Date.now() + nextSpawnDelay);
    console.log(`Next Pixelpal will spawn at: ${nextSpawnTime.toLocaleTimeString()}`);
    
    setTimeout(() => {
      if (activePixelpalCount === 0) {
        spawnPixelpal();
      }
    }, nextSpawnDelay);
  });

  document.body.appendChild(img);

  // Animate entrance
  setTimeout(() => {
    img.style.transition = "opacity 0.5s ease-in, transform 0.5s ease-out";
    img.style.opacity = "0.9";
    img.style.transform = "scale(1)";
    
    // Add gentle bouncing animation
    img.style.animation = "gentle-bounce 2s ease-in-out infinite";
  }, 100);

  // Add CSS animation for bouncing
  if (!document.getElementById('pixelpal-bounce-style')) {
    const style = document.createElement('style');
    style.id = 'pixelpal-bounce-style';
    style.textContent = `
      @keyframes gentle-bounce {
        0%, 20%, 50%, 80%, 100% {
          transform: translateY(0) scale(1);
        }
        40% {
          transform: translateY(-10px) scale(1.05);
        }
        60% {
          transform: translateY(-5px) scale(1.02);
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Make Pixelpal disappear after 8 seconds if not caught
  disappearTimeout = setTimeout(() => {
    if (img.parentNode) {
      img.style.transition = "opacity 1s ease-out";
      img.style.opacity = "0";
      setTimeout(() => {
        if (img.parentNode) {
          img.remove();
          activePixelpalCount = Math.max(0, activePixelpalCount - 1); // Decrement when auto-removed (with safety check)
          
          // Schedule next Pixelpal to spawn after 5 minutes (even if this one disappeared)
          const nextSpawnDelay = 5 * 60 * 1000; // 5 minutes in milliseconds
          const nextSpawnTime = new Date(Date.now() + nextSpawnDelay);
          console.log(`Next Pixelpal will spawn at: ${nextSpawnTime.toLocaleTimeString()} (previous one disappeared)`);
          
          setTimeout(() => {
            if (activePixelpalCount === 0) {
              spawnPixelpal();
            }
          }, nextSpawnDelay);
        }
      }, 1000); // Wait for fade-out animation to complete
    }
  }, 8000); // Disappear after 8 seconds
}

// Clean up any existing Pixelpal elements on page load
function cleanupExistingPixelpal() {
  const existingPixelpal = document.querySelectorAll('.pixelpal');
  existingPixelpal.forEach(img => img.remove());
  activePixelpalCount = 0; // Reset counter
}

// Clean up when page loads
cleanupExistingPixelpal();

// Check every 5 minutes if we need to spawn a Pixelpal (backup check)
setInterval(() => {
  // Only spawn if none are active and it's been a while
  if (activePixelpalCount === 0) {
    spawnPixelpal();
  }
}, 5 * 60 * 1000); // Check every 5 minutes

// Spawn first Pixelpal immediately when the page loads
setTimeout(() => {
  if (activePixelpalCount === 0) {
    spawnPixelpal();
  }
}, 1000);
