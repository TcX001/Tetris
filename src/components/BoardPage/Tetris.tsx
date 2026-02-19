import Board from './Board'
import GameController from './GameController'
import GameStats from './GameStats'
import Previews from './Previews'

import { useBoard } from './hooks/useBoard'
import { useGameStats } from './hooks/useGameStats'
import { usePlayer } from './hooks/usePlayer'

import '../style/Tetris.css'

const Tetris = ({ rows, columns, setGameOver, sendPoints, paused, controllerRef }: any) => {
  const [gameStats, addLinesCleared] = useGameStats();
  const [player, setPlayer, resetPlayer] = usePlayer();
  const [board, setBoard] = useBoard({
    rows,
    columns,
    player,
    resetPlayer,
    addLinesCleared,
  });

  const endGame = () => {
    setGameOver(true);
    sendPoints(gameStats.points);
  };

  return (
    <div className="Tetris">
      {/* Main game board */}
      <Board board={board} />

      {/* Right sidebar: stats + piece preview */}
      <div className="Tetris__sidebar">
        <GameStats gameStats={gameStats} />
        <Previews tetrominoes={player.tetrominoes} />
      </div>

      {/* Hidden controller (keyboard listener) */}
      <GameController
        board={board}
        gameStats={gameStats}
        player={player}
        setGameOver={endGame}
        setPlayer={setPlayer}
        paused={paused}
        controllerRef={controllerRef}
      />
    </div>
  );
};

export default Tetris;
