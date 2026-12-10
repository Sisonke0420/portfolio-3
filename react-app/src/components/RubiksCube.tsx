type StickerColor = 'blue' | 'white' | 'red' | 'yellow' | 'green' | 'orange';

type CubeFace = {
  name: string;
  stickers: StickerColor[];
};

const faces: CubeFace[] = [
  { name: 'front', stickers: ['blue', 'white', 'red', 'yellow', 'red', 'green', 'orange', 'yellow', 'red'] },
  { name: 'back', stickers: ['yellow', 'green', 'orange', 'blue', 'orange', 'white', 'red', 'blue', 'green'] },
  { name: 'right', stickers: ['white', 'red', 'yellow', 'green', 'blue', 'orange', 'red', 'white', 'blue'] },
  { name: 'left', stickers: ['red', 'yellow', 'blue', 'orange', 'green', 'white', 'yellow', 'red', 'orange'] },
  { name: 'top', stickers: ['green', 'orange', 'blue', 'red', 'white', 'yellow', 'blue', 'green', 'red'] },
  { name: 'bottom', stickers: ['blue', 'red', 'green', 'orange', 'yellow', 'white', 'green', 'orange', 'blue'] },
];

function RubiksCube() {
  return (
    <div className="rubiks-cube" aria-hidden="true">
      <div className="rubiks-cube-core">
        {faces.map((face) => (
          <div className={`rubiks-cube-face rubiks-cube-face--${face.name}`} key={face.name}>
            {face.stickers.map((color, index) => (
              <span className={`rubiks-sticker rubiks-sticker--${color}`} key={`${face.name}-${index}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RubiksCube;
