import { CANVAS_WIDTH, CANVAS_HEIGHT, TILE_SIZE } from './config.js';
import { canvas, ctx } from './canvas.js';
import { gameState, resetState } from './state.js';
import { updateUI, updateInventoryUI, performGacha, showUnitInfo, showToast } from './ui.js';
import { drawMap, drawPath, drawPlacementPreview } from './renderer.js';
import { isValidPlacement } from './utils.js';
import Enemy from './classes/Enemy.js';
import Tower from './classes/Tower.js';

// 입력 변수
let mouseX = 0;
let mouseY = 0;

function init() {
    // 이벤트 리스너 등록
    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('gacha-btn').addEventListener('click', performGacha);
    document.getElementById('modal-close-btn').addEventListener('click', () => {
        document.getElementById('gacha-modal').classList.add('hidden');
    });

    canvas.addEventListener('click', handleCanvasClick);
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        mouseX = (e.clientX - rect.left) * scaleX;
        mouseY = (e.clientY - rect.top) * scaleY;
    });

    // 초기 화면 그리기
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawMap();
    drawPath();

    document.getElementById('game-overlay').classList.remove('hidden');
    updateUI();
}

function startGame() {
    resetState();
    document.getElementById('game-overlay').classList.add('hidden');
    updateInventoryUI();
    updateUI();
    gameLoop();
}

function gameLoop() {
    if (!gameState.isRunning) return;

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // 로직 업데이트
    updateWaveLogic();
    gameState.enemies.forEach(e => e.update());
    gameState.enemies = gameState.enemies.filter(e => !e.dead);
    gameState.towers.forEach(t => t.update());
    gameState.projectiles.forEach(p => p.update());
    gameState.projectiles = gameState.projectiles.filter(p => !p.hit);

    // 게임 오버 체크
    if (gameState.lives <= 0) {
        endGame();
        return;
    }

    // 렌더링
    drawMap();
    drawPath();
    gameState.towers.forEach(t => t.draw());
    gameState.enemies.forEach(e => e.draw());
    gameState.projectiles.forEach(p => p.draw());

    // 배치 미리보기
    const gridX = Math.floor(mouseX / TILE_SIZE);
    const gridY = Math.floor(mouseY / TILE_SIZE);
    const valid = isValidPlacement(gridX, gridY);
    drawPlacementPreview(mouseX, mouseY, valid);

    gameState.frame++;
    requestAnimationFrame(gameLoop);
}

function updateWaveLogic() {
    if (gameState.enemiesSpawned < gameState.enemiesToSpawn) {
        gameState.spawnTimer++;
        let spawnInterval = Math.max(20, 60 - gameState.wave * 2);
        
        if (gameState.spawnTimer > spawnInterval) {
            gameState.enemies.push(new Enemy(gameState.wave));
            gameState.enemiesSpawned++;
            gameState.spawnTimer = 0;
        }
    } else if (gameState.enemies.length === 0) {
        startNextWave();
    }
}

function startNextWave() {
    gameState.wave++;
    gameState.money += 50 + (gameState.wave * 10);
    gameState.enemiesToSpawn = 10 + Math.floor(gameState.wave * 1.5);
    gameState.enemiesSpawned = 0;
    gameState.spawnTimer = 0;
    updateUI();
    showToast(`🌊 웨이브 ${gameState.wave} 시작!`);
}

function endGame() {
    gameState.isRunning = false;
    document.getElementById('overlay-title').innerText = "Game Over";
    document.getElementById('overlay-desc').innerText = `${gameState.wave} 웨이브까지 도달했습니다.`;
    document.getElementById('start-btn').innerText = "다시 하기";
    document.getElementById('game-overlay').classList.remove('hidden');
}

function handleCanvasClick() {
    if (gameState.selectedInventoryIndex === -1) return;

    const gridX = Math.floor(mouseX / TILE_SIZE);
    const gridY = Math.floor(mouseY / TILE_SIZE);

    if (isValidPlacement(gridX, gridY)) {
        const cat = gameState.inventory[gameState.selectedInventoryIndex];
        gameState.towers.push(new Tower(cat, gridX, gridY));
        gameState.inventory.splice(gameState.selectedInventoryIndex, 1);
        gameState.selectedInventoryIndex = -1;
        updateInventoryUI();
        showUnitInfo(null);
    } else {
        showToast("🚫 여기에 배치할 수 없습니다!");
    }
}

// 실행
init();