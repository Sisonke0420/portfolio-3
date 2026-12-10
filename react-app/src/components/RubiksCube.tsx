type StickerColor = 'blue' | 'white' | 'red' | 'yellow' | 'green' | 'orange';

type CubeFace = {
  name: string;
  stickers: StickerColor[];
};

const faces: CubeFace[] = [
  { name: 'front', stickers: ['blue', 'red', 'green', 'yellow', 'red', 'green', 'white', 'green', 'green'] },
  { name: 'back', stickers: ['green', 'white', 'blue', 'blue', 'orange', 'blue', 'blue', 'white', 'white'] },
  { name: 'right', stickers: ['white', 'red', 'red', 'white', 'blue', 'red', 'yellow', 'yellow', 'red'] },
  { name: 'left', stickers: ['orange', 'yellow', 'orange', 'orange', 'green', 'green', 'red', 'orange', 'red'] },
  { name: 'top', stickers: ['white', 'orange', 'yellow', 'red', 'white', 'white', 'yellow', 'green', 'orange'] },
  { name: 'bottom', stickers: ['blue', 'orange', 'orange', 'yellow', 'yellow', 'blue', 'green', 'blue', 'yellow'] },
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
