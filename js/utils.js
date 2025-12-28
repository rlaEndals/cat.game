import { TILE_SIZE, PATH_POINTS } from './config.js';
import { gameState } from './state.js';

export function isValidPlacement(gx, gy) {
    if (gameState.towers.some(t => t.gridX === gx && t.gridY === gy)) return false;

    // 경로 충돌 체크 (단순화: 포인트 및 선분 충돌)
    for (let i = 0; i < PATH_POINTS.length - 1; i++) {
        const p1 = PATH_POINTS[i];
        const p2 = PATH_POINTS[i+1];
        
        if (p1.y === p2.y) { // 수평
            const minX = Math.min(p1.x, p2.x);
            const maxX = Math.max(p1.x, p2.x);
            if (gy === p1.y && gx >= minX && gx <= maxX) return false;
        } else if (p1.x === p2.x) { // 수직
            const minY = Math.min(p1.y, p2.y);
            const maxY = Math.max(p1.y, p2.y);
            if (gx === p1.x && gy >= minY && gy <= maxY) return false;
        }
    }
    return true;
}