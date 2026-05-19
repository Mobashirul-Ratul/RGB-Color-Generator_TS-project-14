const colorCode = document.getElementById('colorCode');
const GenerateColor = () => {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    return `rgb(${r},${g},${b})`;
};
const changeColor = () => {
    const color = GenerateColor();
    const colorBox = document.getElementById('colorBox');
    colorBox.style.backgroundColor = color;
    colorCode.innerText = color;
};
document.getElementById('Generate-color').addEventListener('click', () => {
    changeColor();
});
//copy an element//
document.getElementById('copy-code').addEventListener('click', () => {
    const inputTag = document.createElement('input');
    document.body.appendChild(inputTag);
    inputTag.value = colorCode.innerText;
    inputTag.select();
    document.execCommand('copy');
    document.body.removeChild(inputTag);
    alert('Color Code To Clipboard');
});
export {};
//# sourceMappingURL=index.js.map