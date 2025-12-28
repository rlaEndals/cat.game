import { gameState } from './state.js';
import { CAT_TYPES, GACHA_PROBABILITY } from './config.js';

export function updateUI() {
    document.getElementById('wave-display').innerText = gameState.wave;
    document.getElementById('life-display').innerText = gameState.lives;
    document.getElementById('gold-display').innerText = gameState.money;
}

export function updateInventoryUI() {
    const list = document.getElementById('inventory-list');
    list.innerHTML = "";

    gameState.inventory.forEach((cat, index) => {
        const item = document.createElement('div');
        item.className = `aspect-square bg-white border-2 border-slate-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition relative ${gameState.selectedInventoryIndex === index ? 'ring-2 ring-indigo-500 bg-indigo-50' : ''}`;
        
        // [변경] 이미지 태그 사용
        item.innerHTML = `
            <img src="${cat.imageSrc}" class="w-8 h-8 object-contain mb-1 pointer-events-none" onerror="this.src=''"> 
            <div class="text-[10px] font-bold text-gray-500">★${cat.star}</div>
        `;
        
        item.onclick = () => {
            gameState.selectedInventoryIndex = index;
            updateInventoryUI();
            showUnitInfo(cat);
        };
        list.appendChild(item);
    });
}

export function showUnitInfo(cat) {
    const infoDiv = document.getElementById('unit-info');
    const placeholder = document.getElementById('unit-placeholder');

    if (cat) {
        infoDiv.classList.remove('hidden');
        placeholder.classList.add('hidden');
        document.getElementById('info-name').innerText = cat.name;
        document.getElementById('info-rarity').innerText = `★${cat.star} Grade`;
        document.getElementById('info-dmg').innerText = cat.damage;
        document.getElementById('info-range').innerText = cat.range;
        document.getElementById('info-speed').innerText = (60 / cat.cooldown).toFixed(1) + "/s";
    } else {
        infoDiv.classList.add('hidden');
        placeholder.classList.remove('hidden');
    }
}

export function performGacha() {
    const cost = 50;
    if (gameState.money < cost) {
        showToast("돈이 부족합니다!");
        return;
    }

    gameState.money -= cost;
    updateUI();

    const totalWeight = GACHA_PROBABILITY.reduce((a, b) => a + b, 0);
    let random = Math.floor(Math.random() * totalWeight);
    
    let selectedCat = null;
    for (let i = 0; i < CAT_TYPES.length; i++) {
        random -= GACHA_PROBABILITY[i];
        if (random < 0) {
            selectedCat = CAT_TYPES[i];
            break;
        }
    }

    showGachaResult(selectedCat);
    gameState.inventory.push(selectedCat);
    updateInventoryUI();
}

function showGachaResult(cat) {
    const modal = document.getElementById('gacha-modal');
    
    // [변경] 뽑기 결과 이미지 표시
    const iconContainer = document.getElementById('gacha-result-icon');
    iconContainer.innerHTML = `<img src="${cat.imageSrc}" class="w-32 h-32 object-contain mx-auto">`;

    const nameEl = document.getElementById('gacha-result-name');
    nameEl.innerText = `${cat.star}성 ${cat.name}`;
    nameEl.style.color = cat.color === '#fff' ? '#000' : cat.color;
    document.getElementById('gacha-result-desc').innerText = cat.desc;
    modal.classList.remove('hidden');
}

export function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = "fixed top-20 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse z-50";
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}