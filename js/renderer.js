import { CANVAS_WIDTH, CANVAS_HEIGHT, TILE_SIZE, PATH_POINTS } from './config.js';
import { ctx } from './canvas.js';
import { gameState } from './state.js';

export function drawMap() {
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    for (let x = 0; x <= CANVAS_WIDTH; x += TILE_SIZE) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CANVAS_HEIGHT); ctx.stroke();
    }
    for (let y = 0; y <= CANVAS_HEIGHT; y += TILE_SIZE) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CANVAS_WIDTH, y); ctx.stroke();
    }
}

export function drawPath() {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = TILE_SIZE * 0.8;
    ctx.strokeStyle = "#cbd5e1";
    
    ctx.beginPath();
    const start = PATH_POINTS[0];
    ctx.moveTo(start.x * TILE_SIZE + TILE_SIZE/2, start.y * TILE_SIZE + TILE_SIZE/2);
    
    for (let i = 1; i < PATH_POINTS.length; i++) {
        const p = PATH_POINTS[i];
        ctx.lineTo(p.x * TILE_SIZE + TILE_SIZE/2, p.y * TILE_SIZE + TILE_SIZE/2);
    }
    ctx.stroke();

    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "black";
    ctx.fillText("Start", start.x * TILE_SIZE + TILE_SIZE/2, start.y * TILE_SIZE + TILE_SIZE/2);
    const end = PATH_POINTS[PATH_POINTS.length-1];
    ctx.fillText("End", end.x * TILE_SIZE + TILE_SIZE/2, end.y * TILE_SIZE + TILE_SIZE/2);
}

export function drawPlacementPreview(mouseX, mouseY, isValid) {
    if (gameState.selectedInventoryIndex === -1) return;

    const gridX = Math.floor(mouseX / TILE_SIZE);
    const gridY = Math.floor(mouseY / TILE_SIZE);
    
    // 캔버스 밖 체크
    if (gridX < 0 || gridX >= CANVAS_WIDTH / TILE_SIZE || gridY < 0 || gridY >= CANVAS_HEIGHT / TILE_SIZE) return;

    const x = gridX * TILE_SIZE + TILE_SIZE/2;
    const y = gridY * TILE_SIZE + TILE_SIZE/2;
    const cat = gameState.inventory[gameState.selectedInventoryIndex];

    ctx.beginPath();
    ctx.arc(x, y, cat.range, 0, Math.PI * 2);
    ctx.fillStyle = isValid ? "rgba(0, 255, 0, 0.2)" : "rgba(255, 0, 0, 0.2)";
    ctx.fill();
    ctx.strokeStyle = isValid ? "green" : "red";
    ctx.lineWidth = 1;
    ctx.stroke();

    // [변경] 반투명 이미지 그리기
    ctx.globalAlpha = 0.5;
    if (cat.imgObject) {
        ctx.drawImage(cat.imgObject, x - 16, y - 16, 32, 32);
    } else {
        ctx.font = "24px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "black";
        ctx.fillText(cat.name.charAt(0), x, y);
    }
    ctx.globalAlpha = 1.0;
}