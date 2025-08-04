# 📚 Simple Infinite Scroll Project

A lightweight, performance-optimized infinite scroll implementation that loads data in chunks as users scroll, similar to Instagram Reels.

## 🎯 Features

- **Chunked Loading**: Loads 3 chunks at a time for optimal performance
- **Infinite Scroll**: Automatically loads more content as user scrolls
- **Simple & Clean**: Minimal code with maximum functionality
- **Responsive Design**: Works on all devices
- **Real-time Counter**: Shows loaded chunks count

## 🚀 Live Demo

[View Live Demo](https://your-username.github.io/infinite-scroll-project/)

## 📁 Project Structure

```
infinite-scroll-project/
├── index.html          # Main HTML file
├── script.js           # JavaScript logic
├── data.txt            # Sample data file
├── README.md           # Project documentation
└── .gitignore          # Git ignore file
```

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/infinite-scroll-project.git
   cd infinite-scroll-project
   ```

2. **Open in browser:**
   - Double-click `index.html` (simple method)
   - Or use a local server (recommended):
     ```bash
     python -m http.server 8000
     # Then visit: http://localhost:8000
     ```

## 🎯 How It Works

### 1. Data Loading
- Fetches data from `data.txt` file
- Parses content into chunks using regex
- Loads first 3 chunks immediately

### 2. Scroll Detection
- Monitors scroll position
- Triggers new chunk loading when near bottom
- Prevents multiple simultaneous requests

### 3. Content Rendering
- Creates DOM elements for each chunk
- Formats content with basic styling
- Updates counter in real-time

## 💻 Code Overview

### Key Functions:
```javascript
loadData()           // Fetch and parse data
parseChunks()        // Convert text to chunk objects
loadNextChunks()     // Load next batch of chunks
checkScroll()        // Monitor scroll position
renderChunk()        // Create DOM elements
```

### Core Logic:
```javascript
// Load 3 chunks at a time
const endIndex = Math.min(currentChunk + 3, allChunks.length);

// Check if near bottom
if (scrollTop + windowHeight >= documentHeight - 100) {
    loadNextChunks();
}
```

## 🎨 Customization

### Change Chunk Size:
```javascript
// In script.js, line 25
const endIndex = Math.min(currentChunk + 3, allChunks.length);
// Change 3 to any number
```

### Modify Styling:
Edit CSS in `index.html` to change colors, fonts, layout.

### Add Your Data:
Replace `data.txt` with your own chunked data following the format:
```
### Chunk 1: Your Title
Your content here...

### Chunk 2: Another Title
More content here...
```

## 🔧 Technical Details

- **Vanilla JavaScript**: No frameworks required
- **Async/Await**: Modern JavaScript for data fetching
- **Regex Parsing**: Efficient text processing
- **DOM Manipulation**: Dynamic content creation
- **Event Handling**: Scroll event management

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)

## 🙏 Acknowledgments

- Inspired by Instagram Reels infinite scroll
- Built for learning and demonstration purposes

---

⭐ **Star this repository if you found it helpful!** 