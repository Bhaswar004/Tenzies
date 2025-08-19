import { useState, useRef, useEffect } from 'react';
import './App.css';
import Die from "./components/Die";
import { nanoid } from "nanoid";
import Confetti from 'react-confetti';

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const [rollCount, setRollCount] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [timeElapsed, setTimeElapsed] = useState(0);

  const gameWon = dice.every(die => die.isHeld && die.value === dice[0].value);
  const buttonRef = useRef(null);

  // Timer effect
  useEffect(() => {
    let timer;
    if (!gameWon && startTime) {
      timer = setInterval(() => {
        setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameWon, startTime]);

  useEffect(() => {
    if (gameWon) {
      buttonRef.current.focus();
    }
  }, [gameWon]);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid()
    }));
  }

  function rollDice() {
    if (!gameWon) {
      setDice(oldDice => oldDice.map(die =>
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      ));
      setRollCount(prev => prev + 1);
      if (!startTime) setStartTime(Date.now()); // start timer on first roll
    } else {
      setDice(generateAllNewDice());
      setRollCount(0);
      setStartTime(null);
      setTimeElapsed(0);
    }
  }

  function hold(id) {
    setDice(oldDice =>
      oldDice.map(die =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    );
  }

  const diceElements = dice.map(dieObj => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
    />
  ));

  return (
    <main>
      {gameWon && <Confetti />}
      <div aria-live='polite' className='sr-only'>
        {gameWon ? "Congratulations! You've won!" : "Keep rolling to match all dice values."}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
      </p>

      {/* Game stats */}
      <div className="stats">
        <p>Rolls: {rollCount}</p>
        <p>Time: {timeElapsed}s</p>
      </div>

      <div className="dice-container">
        {diceElements}
      </div>

      <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
