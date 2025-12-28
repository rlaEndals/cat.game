export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;
export const TILE_SIZE = 40;

// [변경] imageSrc 경로를 실제 파일 위치에 맞게 수정해주세요.
// 현재는 프로젝트 루트에 assets 폴더가 있다고 가정합니다.
export const CAT_TYPES = [
    { star: 1, name: "아기 냥이", imageSrc: "./assets/preya.png", color: "#9ca3af", damage: 10, range: 100, cooldown: 60, desc: "평범한 아기 고양이" },
    { star: 2, name: "길냥이", imageSrc: "./assets/karina.png", color: "#60a5fa", damage: 25, range: 120, cooldown: 55, desc: "생존 본능이 강한 길고양이" },
    { star: 3, name: "뚱냥이", imageSrc: "./assets/gojo.png", color: "#4ade80", damage: 50, range: 130, cooldown: 50, desc: "밥을 많이 먹어 묵직한 한방" },
    { star: 4, name: "닌자 냥이", imageSrc: "./assets/cat4.png", color: "#a855f7", damage: 100, range: 150, cooldown: 40, desc: "사랑에 빠진 빠른 고양이" },
    { star: 5, name: "마법 냥이", imageSrc: "./assets/cat5.png", color: "#f43f5e", damage: 250, range: 180, cooldown: 35, desc: "마법을 부리는 신비한 고양이" },
    { star: 6, name: "로봇 냥이", imageSrc: "./assets/cat6.png", color: "#facc15", damage: 600, range: 220, cooldown: 25, desc: "미래 기술로 무장한 고양이" },
    { star: 7, name: "킹 냥이", imageSrc: "./assets/cat7.png", color: "#ea580c", damage: 2000, range: 300, cooldown: 15, desc: "백수의 왕, 최강의 고양이" }
];

export const GACHA_PROBABILITY = [400, 300, 150, 100, 40, 9, 1];

export const PATH_POINTS = [
    {x: 0, y: 2}, {x: 5, y: 2}, {x: 5, y: 8}, {x: 2, y: 8}, {x: 2, y: 12}, 
    {x: 10, y: 12}, {x: 10, y: 4}, {x: 15, y: 4}, {x: 15, y: 10}, {x: 19, y: 10}
];