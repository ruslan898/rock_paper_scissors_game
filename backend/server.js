import express from "express";
import { randomInt, randomUUID, randomBytes, createHmac } from "crypto";
import "dotenv/config";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
let games = [];

function isValidMoves(moves) {
  return (
    Array.isArray(moves) &&
    moves.length >= 3 &&
    moves.length % 2 === 1 &&
    moves.every((move) => typeof move === "string" && move.trim().length > 0)
  );
}

function createCommitment(secretKey, payload) {
  const hmac = createHmac("sha256", secretKey);
  hmac.update(JSON.stringify(payload));
  const commitment = hmac.digest("hex");
  return commitment;
}

function deleteUnusedGames(arr) {
  const now = Date.now();
  return arr.filter(
    (item) => !item.used && now - item.createdAt <= 10 * 60 * 1000,
  );
}

function makePayload(game) {
  return {
    gameId: game.gameId,
    moves: game.moves,
    computerMoveIndex: game.computerMoveIndex,
  };
}

app.post("/api/game/start", (req, res) => {
  const { moves } = req.body || {};

  if (!isValidMoves(moves)) {
    return res.status(400).json({
      error:
        "Moves must contain an odd number of non-empty names (at least 3).",
    });
  }

  const gameId = randomUUID();
  const computerMoveIndex = randomInt(0, moves.length);
  const secretKey = randomBytes(32).toString("hex");

  const game = {
    gameId,
    moves,
    computerMoveIndex,
    secretKey,
    used: false,
    createdAt: Date.now(),
  };

  const payload = makePayload(game);
  const commitment = createCommitment(secretKey, payload);

  games = deleteUnusedGames(games);
  games.push(game);

  res.json({ gameId, commitment });
});

app.post("/api/game/reveal", (req, res) => {
  const { gameId, playerMoveIndex } = req.body || {};
  const game = games.find((game) => game.gameId === gameId);

  if (!game || game.used) {
    return res.status(400).json({
      error: "Game not found or already revealed. Start a new round.",
    });
  }

  if (
    !Number.isInteger(playerMoveIndex) ||
    playerMoveIndex < 0 ||
    playerMoveIndex >= game.moves.length
  ) {
    return res.status(400).json({ error: "Invalid player move." });
  }

  game.used = true;
  const payload = makePayload(game);
  const commitment = createCommitment(game.secretKey, payload);

  return res.json({
    ...payload,
    playerMoveIndex,
    secretKey: game.secretKey,
    commitment,
  });
});

app.listen(port, () => console.log(`Server is working on port ${port}`));
