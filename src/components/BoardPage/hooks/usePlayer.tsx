import { useState, useCallback } from "react";

import { randomTetromino } from '../business/Tetrominoes';

type Player = {
  collided: boolean;
  isFastDropping: boolean;
  position: { row: number; column: number };
  tetrominoes: any[];
  tetromino: any;
};

const buildPlayer = (previous?: Player): Player => {
  let tetrominoes: any[];

  if (previous) {
    tetrominoes = [...previous.tetrominoes];
    tetrominoes.unshift(randomTetromino());
  } else {
    tetrominoes = Array(5)
      .fill(0)
      .map(() => randomTetromino());
  }

  return {
    collided: false,
    isFastDropping: false,
    position: { row: 0, column: 4 },
    tetrominoes,
    tetromino: tetrominoes.pop()
  };
};

export const usePlayer = () => {
  const [player, setPlayer] = useState<Player>(buildPlayer());

  const resetPlayer = useCallback(() => {
    setPlayer((prev) => buildPlayer(prev));
  }, []);

  return [player, setPlayer, resetPlayer] as const;
};
