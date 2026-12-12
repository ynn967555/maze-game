// Neon Maze Escape - entry point. The playable game is in index.html (canvas, no deps).
// This file documents the game logic entry for make.fun submission requirements.
export const GAME = { title: "Neon Maze Escape", grid: 15, controls: ["Arrow keys", "WASD", "swipe"] } as const;
console.log(GAME.title, "- open index.html to play");
