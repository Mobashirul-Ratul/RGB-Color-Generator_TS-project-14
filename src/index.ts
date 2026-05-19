const colorCode = document.getElementById('colorCode') as HTMLElement;

const GenerateColor = ():string => {
  const r:number = Math.floor(Math.random() * 255);
  const g:number = Math.floor(Math.random() * 255);
  const b:number = Math.floor(Math.random() * 255);

  return `rgb(${r},${g},${b})`;
};

const changeColor = ():void => {
  const color:string = GenerateColor();
 
  const colorBox = document.getElementById('colorBox') as HTMLDivElement;

  colorBox.style.backgroundColor = color;
  colorCode.innerText = color;
};

(document.getElementById('Generate-color') as HTMLButtonElement).addEventListener('click', () => {
  changeColor();
});

//copy an element//
(document.getElementById('copy-code') as HTMLButtonElement).addEventListener('click', () => {
  const inputTag = document.createElement('input') as HTMLInputElement;
  document.body.appendChild(inputTag);
  inputTag.value = colorCode.innerText;

  inputTag.select();
  document.execCommand('copy');
  document.body.removeChild(inputTag);
  alert('Color Code To Clipboard');
});
