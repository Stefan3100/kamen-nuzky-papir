document.addEventListener('DOMContentLoaded', () => {

  let button = document.querySelector('button');
  let skore = document.querySelector('#skore')
winscore1 = 0
winscore2 = 0
  button.onclick = () => {
    resetgame()
    button.hidden

    let vyber0 = document.querySelector('#vyber0');
    let vyber1 = document.querySelector('#vyber1');
    let vyber2 = document.querySelector('#vyber2');
    let vyber3 = document.querySelector('#vyber3');
    let vyber4 = document.querySelector('#vyber4');
    vyber0.src = "0.png"; 
    vyber1.src = "1.png";
    vyber2.src = "2.png";
    vyber3.src = "3.png";
    vyber4.src = "4.png";
}
vyber0.onclick = () => {
    clearpng()
    hrac1 = 0
    vyhodnoceni()
}
vyber1.onclick = () => {
    clearpng()
    hrac1 = 1
    vyhodnoceni()
}
vyber2.onclick = () => {
    clearpng()
    hrac1 = 2
    vyhodnoceni()
}
vyber3.onclick = () => {
    clearpng()
    hrac1 = 3
    vyhodnoceni()
}
vyber4.onclick = () => {
    clearpng()
    hrac1 = 4
    vyhodnoceni()
}
function vyhodnoceni() {
    do {
    vitez1.innerHTML = "Hráč";
    vitez2.innerHTML = "Počítač";

    hrac2 = Math.floor(Math.random() * 5);

    obr1.src = hrac1 + ".png";
    obr2.src = hrac2 + ".png";

    if (hrac1 === hrac2) {
      remiza = true;
      console.log("Remíza.\nSpouštím další hru.");
    } else if ((hrac1 === 0 && hrac2 == 1) || (hrac1 === 0 && hrac2 === 3)|| (hrac1 === 1 && hrac2 === 2) || (hrac1 === 1 && hrac2 === 3) || (hrac1 === 2 && hrac2 === 0 ) || (hrac1 === 2 && hrac2 === 4) || (hrac1 === 3 && hrac2 ===2 ) || (hrac1 === 3 && hrac2 === 4) || (hrac1 === 4 && hrac2 === 0) || (hrac1 === 4 && hrac2 === 1))  {
      vitez1.innerHTML = "Ty jsi<br/>vyhrál.";
      vitez1.style.color = "red";
      winscore1 += 1;
      remiza = false;
    } else {
      vitez2.innerHTML = "Počítač<br/>vyhrál.";
      vitez2.style.color = "blue"
      winscore2 += 1;
      remiza = false;
    }
  } while (remiza);
skore.style.color = "black"
skore.innerHTML = "Hráč: " + winscore1 + "  Počítač: " + winscore2
}
function clearpng() {
    vyber0.src = ""; 
    vyber1.src = "";
    vyber2.src = "";
    vyber3.src = "";
    vyber4.src = "";
}
function resetgame() {
    vitez1.innerHTML = "";
    vitez2.innerHTML = "";
    obr1.src = "";
    obr2.src = "";
    vitez1.style.color = "black"
    vitez2.style.color = "black"
}
});