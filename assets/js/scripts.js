// for offcanvas
const barBtn = document.getElementById("barBtn");
const closeBtn = document.getElementById("closeBtn");
const offcanvas = document.getElementById("offcanvas");

barBtn.addEventListener("click", (e) => {
    offcanvas.classList.toggle("active");

    e.stopPropagation();
});

offcanvas.addEventListener("click", (e) => {
    e.stopPropagation();
})

document.addEventListener("click", () => {
    offcanvas.classList.remove("active");
});

closeBtn.addEventListener("click", () => {
    offcanvas.classList.remove("active");
});