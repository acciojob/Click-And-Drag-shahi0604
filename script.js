// Your code here.

const container = document.querySelector(".items");
const items = Array.from(container.querySelectorAll(".item"));

const containerRect = () => container.getBoundingClientRect();

items.forEach((item) => {
  const rect = item.getBoundingClientRect();
  const crect = containerRect();
  item.style.position = "absolute";
  item.style.left = `${rect.left - crect.left + container.scrollLeft}px`;
  item.style.top = `${rect.top - crect.top + container.scrollTop}px`;
});

let activeItem = null;
let offsetX = 0;
let offsetY = 0;

const onMouseMove = (e) => {
  if (!activeItem) return;
  const crect = containerRect();

  let x = e.clientX - crect.left - offsetX + container.scrollLeft;
  let y = e.clientY - crect.top - offsetY + container.scrollTop;

  const maxX = container.clientWidth - activeItem.offsetWidth;
  const maxY = container.clientHeight - activeItem.offsetHeight;

  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;

  activeItem.style.left = `${x}px`;
  activeItem.style.top = `${y}px`;
};

const onMouseUp = () => {
  activeItem = null;
  container.classList.remove("active");
  document.removeEventListener("mousemove", onMouseMove);
  document.removeEventListener("mouseup", onMouseUp);
};

items.forEach((item) => {
  item.addEventListener("mousedown", (e) => {
    activeItem = item;
    const rect = item.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    container.classList.add("active");
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });
});

