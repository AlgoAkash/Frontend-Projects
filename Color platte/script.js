// Generate a random hex color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }
  
  // Populate the palette with colors
  function generatePalette() {
    const paletteContainer = document.getElementById('palette');
    paletteContainer.innerHTML = ''; // Clear existing colors
  
    for (let i = 0; i < 5; i++) {
      const color = getRandomColor();
  
      // Create color box
      const colorBox = document.createElement('div');
      colorBox.className = 'color-box';
      colorBox.style.backgroundColor = color;
  
      // Create color code
      const colorCode = document.createElement('p');
      colorCode.className = 'color-code';
      colorCode.textContent = color;
  
      // Copy color code on click
      colorBox.addEventListener('click', () => {
        navigator.clipboard.writeText(color);
        alert(`Copied ${color} to clipboard!`);
      });
  
      // Append to palette
      const colorContainer = document.createElement('div');
      colorContainer.appendChild(colorBox);
      colorContainer.appendChild(colorCode);
  
      paletteContainer.appendChild(colorContainer);
    }
  }
  
  // Initial Palette Generation
  generatePalette();
  
  // Generate new palette on button click
  document.getElementById('generate-palette').addEventListener('click', generatePalette);
  