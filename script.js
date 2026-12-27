const openers = document.querySelectorAll("[data-open]");
const closers = document.querySelectorAll("[data-close]");
const dimmer = document.querySelector("#screenDim");
const cartDrawer = document.querySelector("#cartDrawer");
const mobileMenu = document.querySelector("#mobileMenu");
let activePanel = null;

const openPanel = (id) => {
  const panel = document.getElementById(id);
  if (!panel) return;

  if (panel instanceof HTMLDialogElement) {
    panel.showModal();
    return;
  }

  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  dimmer.classList.add("open");
  document.body.classList.add("panel-open");
  activePanel = panel;
};

const closePanel = (panel) => {
  if (!panel) return;
  if (panel instanceof HTMLDialogElement) {
    panel.close();
    return;
  }
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  dimmer.classList.remove("open");
  document.body.classList.remove("panel-open");
  activePanel = null;
};

openers.forEach((button) => {
  button.addEventListener("click", () => openPanel(button.dataset.open));
});

closers.forEach((button) => {
  button.addEventListener("click", () => closePanel(document.getElementById(button.dataset.close)));
});

dimmer.addEventListener("click", () => closePanel(activePanel || cartDrawer));

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => closePanel(mobileMenu));
});

document.querySelectorAll(".cart-empty a").forEach((link) => {
  link.addEventListener("click", () => closePanel(cartDrawer));
});

const searchForm = document.querySelector("#searchForm");
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = document.querySelector("#siteSearch").value.trim();
  const message = document.querySelector("#searchMessage");
  if (!query) {
    message.textContent = "请输入要查找的系列名称。";
    return;
  }
  const match = [...document.querySelectorAll(".directory-card")].find((card) =>
    card.textContent.toLowerCase().includes(query.toLowerCase()),
  );
  message.textContent = match
    ? `找到「${match.querySelector("strong").textContent}」，商品目录正在恢复中。`
    : "暂未找到该系列。当前可浏览护肤、香水、洗护和彩妆。";
});

document.querySelector("#searchDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
