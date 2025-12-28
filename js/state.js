export const gameState = {
    money: 100,
    lives: 20,
    wave: 1,
    isRunning: false,
    gameOver: false,
    inventory: [],
    towers: [],
    enemies: [],
    projectiles: [],
    frame: 0,
    selectedInventoryIndex: -1,
    spawnTimer: 0,
    enemiesToSpawn: 0,
    enemiesSpawned: 0
};

export function resetState() {
    gameState.money = 150;
    gameState.lives = 20;
    gameState.wave = 1;
    gameState.isRunning = true;
    gameState.gameOver = false;
    gameState.inventory = [];
    gameState.towers = [];
    gameState.enemies = [];
    gameState.projectiles = [];
    gameState.enemiesToSpawn = 10;
    gameState.enemiesSpawned = 0;
    gameState.spawnTimer = 0;
}