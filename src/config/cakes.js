import frameList from './frameList.json';

export const cakesData = [
  {
    id: 'chocolate-truffle',
    name: 'CHOCOLATE',
    subtitle: 'PREMIUM TRUFFLE & CHOCO-CHIP',
    description: 'Winner of India Bake Show 2025. A decadent combination of rich, dark cocoa and smooth ganache layers, crafted with 100% eggless perfection.',
    themeAccentColor: '#d29668', 
    frameCount: frameList.length,
    framesPath: '/ezgif-split',
  },
  {
    id: 'white-forest',
    name: 'WHITE FOREST',
    subtitle: 'VANILLA BEAN & CHERRY',
    description: 'Light, airy, and delicately infused with authentic Madagascar vanilla beans. 100% natural ingredients with no added colors.',
    themeAccentColor: '#e0d8c8', 
    frameCount: frameList.length,
    framesPath: '/ezgif-split',
  },
  {
    id: 'red-velvet',
    name: 'RED VELVET',
    subtitle: 'CLASSIC COCOA & BEETROOT',
    description: 'Vibrant natural color meets velvet-smooth texture. A bold, fruity indulgence presented as modern culinary art, 100% eggless.',
    themeAccentColor: '#c55c70', 
    frameCount: frameList.length,
    framesPath: '/ezgif-split',
  }
];

export const getFrameUrl = (path, index) => {
  // Use the pre-generated frameList for exact filenames
  const filename = frameList[index];
  return `${path}/${filename}`;
};

