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
                // 단순화된 진행도 계산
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
        
        ctx.fillStyle = this.type.color;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.font = "24px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.type.icon, 0, 2);
        
        ctx.fillStyle = "white";
        ctx.font = "10px Arial";
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.strokeText("★".repeat(this.type.star), 0, -20);
        ctx.fillText("★".repeat(this.type.star), 0, -20);

        ctx.restore();
    }
}