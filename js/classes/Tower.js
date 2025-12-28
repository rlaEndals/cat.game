import { TILE_SIZE } from '../config.js';
import { ctx } from '../canvas.js';
import { gameState } from '../state.js';
import Projectile from './Projectile.js';

export default class Tower {
    constructor(type, gridX, gridY) {
        this.type = type;
        this.gridX = gridX;
        this.gridY = gridY;
        this.x = gridX * TILE_SIZE + TILE_SIZE/2;
        this.y = gridY * TILE_SIZE + TILE_SIZE/2;
        this.cooldownTimer = 0;
    }

    update() {
        if (this.cooldownTimer > 0) this.cooldownTimer--;

        if (this.cooldownTimer <= 0) {
            const target = this.findTarget();
            if (target) {
                this.shoot(target);
                this.cooldownTimer = this.type.cooldown;
            }
        }
    }

    findTarget() {
        let bestTarget = null;
        let maxProgress = -1;

        for (const enemy of gameState.enemies) {
            if (enemy.dead) continue;
            
            const dx = enemy.x - this.x;
            const dy = enemy.y - this.y;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if (dist <= this.type.range) {
                const progress = enemy.pathIndex * 1000 + (1000 - Math.sqrt((enemy.targetPoint.x*TILE_SIZE - enemy.x)**2 + (enemy.targetPoint.y*TILE_SIZE - enemy.y)**2));
                
                if (progress > maxProgress) {
                    maxProgress = progress;
                    bestTarget = enemy;
                }
            }
        }
        return bestTarget;
    }

    shoot(target) {
        gameState.projectiles.push(new Projectile(this.x, this.y, target, this.type.damage, this.type.color));
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 배경 원 (등급 색상)
        ctx.fillStyle = this.type.color;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // [변경] 이미지가 있으면 이미지 그리기, 없으면 텍스트(안전장치)
        if (this.type.imgObject) {
            // 이미지를 중앙에 그림 (32x32 크기)
            ctx.drawImage(this.type.imgObject, -16, -16, 32, 32);
        } else {
            ctx.font = "24px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "white";
            ctx.fillText(this.type.name.charAt(0), 0, 2);
        }
        
        // 별 그리기
        ctx.fillStyle = "white";
        ctx.font = "10px Arial";
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.strokeText("★".repeat(this.type.star), 0, -20);
        ctx.fillText("★".repeat(this.type.star), 0, -20);

        ctx.restore();
    }
}