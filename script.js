const intro = document.querySelector("#intro");
const skipIntro = document.querySelector("#skipIntro");
const introMark = document.querySelector("#introMark");
const nav = document.querySelector("#nav");
const menuButton = document.querySelector("#menuButton");
const mobileMenu = document.querySelector("#mobileMenu");
const closeMenu = document.querySelector("#closeMenu");
const cartButton = document.querySelector("#cartButton");
const closeCart = document.querySelector("#closeCart");
const cartDrawer = document.querySelector("#cartDrawer");
const overlay = document.querySelector("#overlay");

const closeIntro = () => intro.classList.add("hidden");
skipIntro.addEventListener("click", closeIntro);
introMark.addEventListener("click", closeIntro);

window.addEventListener("scroll", () => {
  nav.classList.toggle("fixed", window.scrollY > 80);
}, { passive: true });

menuButton.addEventListener("click", () => {
  mobileMenu.classList.add("open");
  mobileMenu.setAttribute("aria-hidden", "false");
});

closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});

const openCart = () => {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  document.body.classList.add("locked");
};

const closeCartDrawer = () => {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
  document.body.classList.remove("locked");
};

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);

const heroProduct = document.querySelector("#heroProduct");
const hero = document.querySelector(".hero");
hero.addEventListener("pointermove", (event) => {
  if (window.matchMedia("(max-width: 700px)").matches) return;
  const rect = hero.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  heroProduct.style.transform = `rotateY(${-12 + x * 10}deg) rotateX(${y * -5}deg) rotateZ(-2deg)`;
});

const productObject = document.querySelector("#productObject");
const productStage = document.querySelector("#productStage");
let dragging = false;
let startX = 0;
let rotation = -10;

productStage.addEventListener("pointerdown", (event) => {
  dragging = true;
  startX = event.clientX;
  productStage.setPointerCapture(event.pointerId);
});

productStage.addEventListener("pointermove", (event) => {
  if (!dragging) return;
  const delta = event.clientX - startX;
  const nextRotation = Math.max(-70, Math.min(70, -10 + delta * 0.35));
  rotation = nextRotation;
  productObject.style.transform = `rotateY(${rotation}deg)`;
});

productStage.addEventListener("pointerup", () => {
  dragging = false;
});

const canvas = document.querySelector("#goldWave");
const context = canvas.getContext("2d");
let width = 0;
let height = 0;
let pointerX = 0;
let pointerY = 0;

const resizeCanvas = () => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  width = rect.width;
  height = rect.height;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
};

window.addEventListener("resize", resizeCanvas);
hero.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
});
resizeCanvas();

const drawWave = (time) => {
  context.clearRect(0, 0, width, height);
  context.globalCompositeOperation = "screen";

  for (let line = 0; line < 11; line += 1) {
    context.beginPath();
    const base = height * (0.42 + line * 0.018);
    for (let x = width * 0.42; x <= width * 0.96; x += 5) {
      const relative = x / width;
      const localPointer = pointerX ? (x - pointerX) / 90 : 0;
      const pointerInfluence = Math.exp(-(localPointer * localPointer)) * (pointerY ? (pointerY - base) * 0.08 : 0);
      const y = base
        + Math.sin(relative * 12 + time * 0.00045 + line * 0.34) * (14 + line * 0.7)
        + Math.sin(relative * 29 - time * 0.00028) * 3
        + pointerInfluence;
      if (x === width * 0.42) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.strokeStyle = `rgba(207,175,105,${0.12 - line * 0.006})`;
    context.lineWidth = line % 3 === 0 ? 1.2 : 0.6;
    context.stroke();
  }

  context.globalCompositeOperation = "source-over";
  requestAnimationFrame(drawWave);
};

requestAnimationFrame(drawWave);
