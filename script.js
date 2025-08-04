// Simple Infinite Scroll
let currentChunk = 0;
let allChunks = [];
let isLoading = false;

// Load data from file
async function loadData() {
    try {
        const response = await fetch('data.txt');
        const data = await response.text();
        allChunks = parseChunks(data);
        loadNextChunks();
    } catch (error) {
        console.error('Error loading data:', error);
        document.getElementById('content').innerHTML = '<div class="loading">Error loading data</div>';
    }
}

// Parse chunks from data
function parseChunks(data) {
    const chunks = [];
    const chunkRegex = /### Chunk (\d+): ([^\n]+)\n([\s\S]*?)(?=### Chunk \d+:|$)/g;
    
    let match;
    while ((match = chunkRegex.exec(data)) !== null) {
        chunks.push({
            number: parseInt(match[1]),
            title: match[2].trim(),
            content: match[3].trim()
        });
    }
    return chunks;
}

// Load next 3 chunks
function loadNextChunks() {
    if (isLoading || currentChunk >= allChunks.length) return;
    
    isLoading = true;
    showLoading();
    
    setTimeout(() => {
        const endIndex = Math.min(currentChunk + 3, allChunks.length);
        
        for (let i = currentChunk; i < endIndex; i++) {
            renderChunk(allChunks[i]);
        }
        
        currentChunk = endIndex;
        updateCounter();
        isLoading = false;
        hideLoading();
    }, 500);
}

// Render a chunk
function renderChunk(chunk) {
    const div = document.createElement('div');
    div.className = 'chunk';
    div.innerHTML = `
        <h3>Chunk ${chunk.number}: ${chunk.title}</h3>
        <div>${formatContent(chunk.content)}</div>
    `;
    document.getElementById('content').appendChild(div);
}

// Format content
function formatContent(content) {
    return content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
}

// Show loading
function showLoading() {
    const div = document.createElement('div');
    div.className = 'loading';
    div.id = 'loading';
    div.textContent = 'Loading...';
    document.getElementById('content').appendChild(div);
}

// Hide loading
function hideLoading() {
    const loading = document.getElementById('loading');
    if (loading) loading.remove();
}

// Update counter
function updateCounter() {
    document.getElementById('counter').textContent = `Chunks: ${currentChunk}`;
}

// Check scroll position
function checkScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    if (scrollTop + windowHeight >= documentHeight - 100) {
        loadNextChunks();
    }
}

// Start the app
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    window.addEventListener('scroll', checkScroll);
}); 