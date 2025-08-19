export default function Die(props) {
  const style = {
    backgroundColor: props.isHeld ? "#59E391" : "white"
  };

  
  const dicePips = {
    1: [[1,1]],
    2: [[0,0],[2,2]],
    3: [[0,0],[1,1],[2,2]],
    4: [[0,0],[0,2],[2,0],[2,2]],
    5: [[0,0],[0,2],[1,1],[2,0],[2,2]],
    6: [[0,0],[0,2],[1,0],[1,2],[2,0],[2,2]]
  };

  return (
    <button
      style={style}
      onClick={props.hold}
      aria-pressed={props.isHeld}
      aria-label={`Die with value ${props.value} and ${props.isHeld ? "held" : "not held"}`}
    >
      <div className="die-face">
        {dicePips[props.value].map((pos, i) => (
          <span
            key={i}
            className="pip"
            style={{ gridRow: pos[0] + 1, gridColumn: pos[1] + 1 }}
          />
        ))}
      </div>
    </button>
  );
}
