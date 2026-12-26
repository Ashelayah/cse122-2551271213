const form = document.querySelector(".thanh-nhap");
const input = form.querySelector("input");
const danhSach = document.querySelector("ul");
const chanTrang = document.querySelector(".chan-trang");

let congViec = [
  { ten: "Đọc chương HTML5 cơ bản", done: true },
  { ten: "Làm bài tập CSS Grid", done: false },
  { ten: "Quay video OBS nộp bài", done: false }
];

function hienThi() {
  danhSach.innerHTML = "";

  congViec.forEach((viec) => {
    const li = document.createElement("li");
    li.classList.toggle("done", viec.done);

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", () => {
      viec.done = !viec.done;
      hienThi();
    });

    nutXoa.addEventListener("click", (e) => {
      e.stopPropagation();
      congViec = congViec.filter((item) => item !== viec);
      hienThi();
    });

    li.append(oKiem, ten, nutXoa);
    danhSach.appendChild(li);
  });

  const conLai = congViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ten = input.value.trim();
  if (!ten) return;
  congViec.push({ ten, done: false });
  input.value = "";
  hienThi();
});

hienThi();
