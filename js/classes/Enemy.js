import { TILE_SIZE, PATH_POINTS } from '../config.js';
import { ctx } from '../canvas.js';
import { gameState } from '../state.js';
import { updateUI } from '../ui.js';

export default class Enemy {
    constructor(wave) {
        this.hpMax = 20 * Math.pow(1.3, wave - 1); 
        this.hp = this.hpMax;
        this.speed = 1.5 + (wave * 0.05);
        this.radius = 12;
        this.reward = 5 + Math.floor(wave / 2);
        
        this.pathIndex = 0;
        this.targetPoint = PATH_POINTS[1];
        
        const start = PATH_POINTS[0];
        this.x = start.x * TILE_SIZE + TILE_SIZE/2;
        this.y = start.y * TILE_SIZE + TILE_SIZE/2;
        
        this.dead = false;
    }

    update() {
        if (this.dead) return;

        const tx = this.targetPoint.x * TILE_SIZE + TILE_SIZE/2;
        const ty = this.targetPoint.y * TILE_SIZE + TILE_SIZE/2;
        const dx = tx - this.x;
        const dy = ty - this.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        if (dist < this.speed) {
            this.pathIndex++;
            if (this.pathIndex >= PATH_POINTS.length - 1) {
                this.reachEnd();
                return;
            }
            this.targetPoint = PATH_POINTS[this.pathIndex + 1];
        } else {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
    }

    draw() {
        if (this.dead) return;
        
        ctx.fillStyle = `hsl(${ (gameState.wave * 20) % 360 }, 70%, 50%)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();

        // HP Bar
        const hpPercent = this.hp / this.hpMax;
        ctx.fillStyle = "red";
        ctx.fillRect(this.x - 10, this.y - 20, 20, 4);
        ctx.fillStyle = "#00ff00";
        ctx.fillRect(this.x - 10, this.y - 20, 20 * hpPercent, 4);
    }

    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp <= 0) {
            this.hp = 0;
            this.dead = true;
            gameState.money += this.reward;
            updateUI();
        }
    }

    reachEnd() {
        this.dead = true;
        gameState.lives--;
        updateUI();
    }
}