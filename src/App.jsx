import React, { useEffect, useState } from 'react'
import './App.css'
import TextType from './Components/TextType';
const App = () => {

  const [boxes, setBoxes] = useState(['','','','','','','','','']);
  const [gameOver, setGameover] = useState(false);

  const winPattern = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  // ---------------------------
  // CHECK WINNER (for UI)
  // ---------------------------
  function checkWinner(boxes){
    winPattern.forEach(pattern => {
      let [a,b,c] = pattern;
      if (boxes[a] && boxes[a] === boxes[b] && boxes[a] === boxes[c]) {
        alert(`Winner is ${boxes[a]}`);
        setGameover(true);
      }
    });
  }

  useEffect(() => { checkWinner(boxes); }, [boxes]);

  // ---------------------------
  // EVALUATE BOARD (for minimax)
  // ---------------------------
  function evaluate(board, aiPlayer, huPlayer) {
    for (const [a,b,c] of winPattern) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a] === aiPlayer ? 1 : -1;
      }
    }

    if (!board.includes("")) return 0; // draw
    return null; // game not over
  }


  // ---------------------------
  // MINIMAX FUNCTION
  // ---------------------------
  function minimax(board, isMaximizing, aiPlayer="O", huPlayer="X") {
    const result = evaluate(board, aiPlayer, huPlayer);
    if (result !== null) return result;

    let scores = [];

    const availableMoves = [];
    board.forEach((val, i) => {
      if (val === "") availableMoves.push(i);
    });

    if (isMaximizing) {
      let bestScore = -Infinity;

      availableMoves.forEach(move => {
        const newBoard = [...board];
        newBoard[move] = aiPlayer;

        const score = minimax(newBoard, false, aiPlayer, huPlayer);
        bestScore = Math.max(bestScore, score);
      });

      return bestScore;
    } 
    else {
      let bestScore = Infinity;

      availableMoves.forEach(move => {
        const newBoard = [...board];
        newBoard[move] = huPlayer;

        const score = minimax(newBoard, true, aiPlayer, huPlayer);
        bestScore = Math.min(bestScore, score);
      });

      return bestScore;
    }
  }


  // ---------------------------
  // FIND BEST MOVE FOR AI
  // ---------------------------
  function bestMove(board) {
    let bestScore = -Infinity;
    let move;
    const aiPlayer = "O", huPlayer = "X";

    board.forEach((val, index) => {
      if (val === "") {
        const newBoard = [...board];
        newBoard[index] = aiPlayer;

        const score = minimax(newBoard, false, aiPlayer, huPlayer);

        if (score > bestScore) {
          bestScore = score;
          move = index;
        }
      }
    });

    return move;
  }


  // ---------------------------
  // UI + GAME LOGIC
  // ---------------------------
  return (
    <div className='Game-area'>
      <TextType
      text={["TIC TAC TOE","Play with AI","AI Uses Min Max Algo"]}
      typingSpeed={200}
      pauseDuration={2000}
      showCursor={true}
      cursorCharacter="_"
    />

      <div className="btn-area">
        {[...Array(9)].map((_, index) => (
          <button
            key={index}
            id="btn"
            onClick={() => {
              if (boxes[index] === '' && !gameOver) {

                // PLAYER MOVE
                const copy = [...boxes];
                copy[index] = "X";
                setBoxes(copy);

                // AI MOVE
                setTimeout(() => {
                  const aiIndex = bestMove(copy);
                  if (aiIndex !== undefined && !gameOver) {
                    const aiCopy = [...copy];
                    aiCopy[aiIndex] = "O";
                    setBoxes(aiCopy);
                  }
                });

              }
            }}
          >
            {boxes[index]}
          </button>
        ))}
      </div>

      <button 
        id='reset-btn' 
        onClick={() => {
          setBoxes(Array(9).fill(''));
          setGameover(false);
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default App;
