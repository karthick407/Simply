// Automatically create grid tiles for the background
const grid = document.querySelector('.grid');
for(let i=0; i<64; i++) {
  grid.appendChild(document.createElement('span'));
}
