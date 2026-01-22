const foto = document.getElementById("foto");
const teks = document.getElementById("teks");
const lagu = document.getElementById("lagu");
const btn = document.getElementById("playBtn");

const fotos = ["foto1.jpg", "foto2.jpg", "foto3.jpg", "foto4.jpg"];
let indexFoto = 0;

const puisi = `
Aku mencintaimu dengan cara yang tenang.
Tanpa pengumuman,
tanpa janji yang dipaksa panjang.

Aku hanya memilih tinggal,
saat dunia mengajarkan
bahwa pergi sering terasa lebih mudah.

Aku takut kehilanganmu,
bukan karena aku lemah,
melainkan karena bersamamu
aku akhirnya merasa utuh.

Jika suatu hari aku menggenggam lebih erat,
itu bukan posesif.
Itu caraku menjaga
sesuatu yang tak ingin
aku ulang kehilangannya.
`;

let charIndex = 0;

function typeWriter() {
  if (charIndex < puisi.length) {
    teks.textContent += puisi.charAt(charIndex);
    charIndex++;

    // auto scroll
    teks.scrollTop = teks.scrollHeight;

    setTimeout(typeWriter, 40);
  }
}

function nextFoto() {
  foto.classList.remove("show");
  setTimeout(() => {
    indexFoto = (indexFoto + 1) % fotos.length;
    foto.src = fotos[indexFoto];
    foto.classList.add("show");
  }, 1400);
}

/* HUJAN */
function rain() {
  for (let i = 0; i < 50; i++) {
    const d = document.createElement("div");
    d.className = "drop";
    d.style.left = Math.random() * 100 + "vw";
    d.style.animationDelay = Math.random() + "s";
    document.body.appendChild(d);
  }
}

/* HATI */
function hearts() {
  setInterval(() => {
    const h = document.createElement("div");
    h.className = "heart";
    h.textContent = "❤";
    h.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 6000);
  }, 900);
}

btn.onclick = () => {
  btn.classList.add("hidden");
  lagu.play();

  foto.classList.add("show");

  teks.textContent = "";
  charIndex = 0;
  teks.style.opacity = 0;

  setTimeout(() => {
    teks.style.opacity = 1;
    typeWriter();
  }, 600);

  setInterval(nextFoto, 9000);
  rain();
  hearts();
};