const nut = document.querySelector(".cong-gat");
const trangThai = document.querySelector(".trang-thai");

nut.addEventListener("click", () => {
  const toi = document.body.classList.toggle("toi");
  nut.setAttribute("aria-pressed", toi);
  trangThai.textContent = `Đây là giao diện ở chế độ ${toi ? "TỐI (đang bật)" : "SÁNG (đang tắt)"}.`;
});
