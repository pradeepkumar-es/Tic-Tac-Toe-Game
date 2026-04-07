import { useState } from "react";
function Square({ value, onSquareClick }) {
  // const [value, setValue] = useState(null);

  // function handleClick() {
  //   setValue("X");
  // }
  return (
    // <button className="square" onClick={handleClick}>
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}
// export default function Board() { //lifted state up to Game from board
function Board({ isXNext, squares, onPlay }) {
  // const [squares, setSquares] = useState(Array(9).fill(null));
  // const [isXNext, setIsXNext] = useState(true);

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      //also check always whenever we encountered already filled square
      //if already filled then return to avoid overwriting of turn on same square
      return;
    }
    let nextSquares = squares.slice(); //shallow copy of original Array
    if (isXNext) {
      nextSquares[i] = "O";
    } else {
      nextSquares[i] = "X";
    }
    // setSquares(nextSquares); //let react to know that state has changed so that component get re-rendered to display updated value
    // setIsXNext(!isXNext); //flip the turn
    onPlay(nextSquares);
  }

  //display the winner if returned any charcter otherwise show who's nest turn in the game
  let status;
  let winner = calculateWinner(squares);
  if (winner) {
    status = "winner: " + winner;
  } else {
    status = "Next Player: " + (isXNext ? "O" : "X");
  }
  return (
    <>
      <div>{status}</div>
      <div className="board-row">
        {/* <Square value={squares[0]} onSquareClick={handleClick(0)} /> */}
        {/* in this above line code, handleClick will be called immediately on render which return undefined and passed to child component as props,
         in resultant setSquares() will be called
        and state get changed due to which Board component will be re-rendered, due to this handleClick will be called again
        and form infinite loop of call and re-render. react will through error of to-many renders, react limit number of renders to avoid infinite loop.
        solution is to use arrow function which on render will just create function but not execute it and pass as refrence to child component as props
        , when user click the square, arrow function and then code after arrow function will run */}
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}
function calculateWinner(squares) {
  let lines = [
    //all possible index of lines
    //all horizontal lines
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    //all vertical lines
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    //all diagonal diagonal lines
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]; //destructure all 3 indices of lines
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      //if character on squares in the  lines is same then that charcter is winner
      return squares[a];
    }
  }
  return null;
}
export default function Game() {
  // const [isXNext, setIsXNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]); //storing of all boards
  const [currentMove, setCurrentMove] = useState(0);
  const currentSqaures = history[currentMove]; //latest board
  let isXNext = currentMove % 2 === 0; ////if move is even, set the turn for X

  function handlePlay(nextSquares) {
    let nextHistory = [...history.slice(0, currentMove + 1), nextSquares]; //keep the history upto current move only and then add next
    setHistory(nextHistory); //setting board on next move
    setCurrentMove(nextHistory.length - 1);
    // setIsXNext(!isXNext);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    // setIsXNext(nextMove % 2 == 0); //if move is even, set the turn for X
  }

  let moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to start";
    }
    return (
      <li key={move}>
        {/* here it is safe to use move key as index of array because because in middle we are not re-ordering , delete, insert the li elements */}
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });
  return (
    <>
      <div className="game">
        <div className="game-board">
          <Board
            isXNext={isXNext}
            squares={currentSqaures}
            onPlay={handlePlay}
          />
        </div>
      </div>
      <div className="game-info">
        {/* react automatically render each element of array of elements internally */}
        <ol>{moves}</ol>
      </div>
    </>
  );
}
