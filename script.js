'use strict';

// 必要な要素を取得
const colorBoxes = document.querySelectorAll('.color-box');
const generateBtn = document.getElementById('generate-btn');
const toast = document.getElementById('toast');

/**
 * ランダムなHEXカラーコードを生成する関数
 * @returns {string} #RRGGBB形式の文字列
 */
function generateRandomColor() {
    const chars = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += chars[Math.floor(Math.random() * 16)];
    }
    return color;
}

/**
 * 画面の色を更新する関数
 */
function updateColors() {
    colorBoxes.forEach(box => {
        const newColor = generateRandomColor();
        const hexText = box.querySelector('.hex-code');
        
        // 背景色を変更
        box.style.backgroundColor = newColor;
        // テキストを変更
        hexText.innerText = newColor;
    });
}

/**
 * 色コードをクリップボードにコピーする関数
 * @param {string} text コピーするテキスト
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast();
    }).catch(err => {
        console.error('コピーに失敗しました', err);
    });
}

/**
 * 「コピーしました」の通知を表示する関数
 */
function showToast() {
    toast.classList.add('show');
    // 2秒後に消す
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// --- イベントリスナーの設定 ---

// ボタンをクリックした時
generateBtn.addEventListener('click', updateColors);

// スペースキーを押した時
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        event.preventDefault(); // スクロール防止
        updateColors();
    }
});

// カラーボックスをクリックした時（コピー処理）
colorBoxes.forEach(box => {
    box.addEventListener('click', () => {
        const hexText = box.querySelector('.hex-code').innerText;
        copyToClipboard(hexText);
    });
});

// 初回ロード時にも色を生成
updateColors();