# 🎮 PixelPals Collector

A fun and interactive Chrome extension that brings adorable pixel companions to your browsing experience! Catch randomly spawning PixelPals as you browse the web and build your collection.

## ✨ Features

- **Random Spawns**: PixelPals appear on web pages every 5 minutes
- **4 Rarity Tiers**: Collect Common, Rare, Epic, and Legendary PixelPals
  - Common: 60% spawn chance
  - Rare: 25% spawn chance
  - Epic: 10% spawn chance
  - Legendary: 5% spawn chance
- **13 Unique PixelPals**: Each with their own adorable pixel art design
- **Interactive Catching**: Click on PixelPals to catch them before they disappear
- **Collection Tracking**: View your collection organized by rarity and individual toys
- **Leaderboard**: See which PixelPals you've caught the most
- **Sound Effects**: Satisfying audio feedback when catching PixelPals
- **Smooth Animations**: Gentle bouncing animations and fade effects

## 🚀 Installation

### From Source (Developer Mode)

1. Clone or download this repository
   ```bash
   git clone https://github.com/yourusername/pixelpals.git
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable **Developer mode** (toggle in the top-right corner)

4. Click **Load unpacked**

5. Select the `PixelPals` folder from this project

6. The extension is now installed! Look for the PixelPal icon in your toolbar

## 🎯 How to Play

1. **Browse Normally**: Visit any website and wait for PixelPals to appear
2. **Spot a PixelPal**: A cute pixel character will spawn randomly on the page
3. **Click to Catch**: Click on the PixelPal before it disappears (you have 8 seconds!)
4. **Build Your Collection**: Open the extension popup to view your catches
5. **Track Your Progress**: See stats by rarity and which PixelPals you've collected

## 📊 Collection Stats

The extension popup displays:
- **Collection by Rarity**: Total counts for each rarity tier
- **Toy Collection**: Visual gallery of all 13 PixelPals with individual catch counts
- **Leaderboard**: Top 5 most-caught PixelPals

## 🛠️ Technical Details

- **Manifest Version**: 3
- **Permissions**: 
  - `activeTab`: Inject PixelPals on active pages
  - `storage`: Save your collection data
  - `scripting`: Run content scripts
- **Content Script**: Runs on all URLs to spawn PixelPals
- **Popup Interface**: HTML/CSS/JavaScript interface for viewing collection

## 📁 Project Structure

```
PixelPals/
├── manifest.json          # Extension configuration
├── content.js            # Core spawning and catching logic
├── icons/               # Extension icons
├── images/              # PixelPal character sprites (13 unique designs)
├── sounds/              # Sound effects for catching
└── popup/
    ├── popup.html       # Collection viewer interface
    ├── popup.css        # Styling for popup
    └── popup.js         # Popup logic and data display
```

## 🎨 Customization

You can customize the extension by:
- Adjusting spawn intervals in `content.js` (default: 5 minutes)
- Modifying rarity chances in the `rarities` array
- Changing the disappear timer (default: 8 seconds)
- Adding more PixelPal designs to the `images/` folder

## 🔧 Development

To modify the extension:

1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the PixelPals extension card
4. Reload any open tabs to see the changes

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Share your PixelPal designs

## 🎮 Credits

- Sound effects from Mixkit
- Pixel art sprites (add attribution if applicable)

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check existing issues for solutions

---

**Happy Collecting! 🎉**

Catch 'em all and build the ultimate PixelPal collection!
