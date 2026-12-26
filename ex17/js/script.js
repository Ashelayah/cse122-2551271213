const form = document.querySelector(".the-dk");
const hoTen = document.querySelector("#name");
const email = document.querySelector("#email");
const matKhau = document.querySelector("#password");
const xacNhan = document.querySelector("#confirm");

const quyTac = new Map([
  [hoTen, (v) => v.trim().length >= 2 ? "" : "Họ và tên phải có ít nhất 2 ký tự"],
  [email, (v) => {
    const giaTri = v.trim();
    if (!giaTri) return "Email không được để trống";
    if (!giaTri.includes("@")) return "Email không hợp lệ (thiếu @)";
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(giaTri)) return "Email không hợp lệ (thiếu tên miền)";
    return "";
  }],
  [matKhau, (v) => v.length >= 6 ? "" : "Mật khẩu phải có ít nhất 6 ký tự"],
  [xacNhan, (v) => {
    if (!v) return "Vui lòng xác nhận mật khẩu";
    return v === matKhau.value ? "" : "Mật khẩu xác nhận không khớp";
  }]
]);

function kiemTra(input) {
  const loi = quyTac.get(input)(input.value);
  const thongBao = input.nextElementSibling;

  input.className = loi ? "loi" : "ok";
  thongBao.className = loi ? "tb loi" : "tb ok";
  thongBao.textContent = loi ? `✗ ${loi}` : "✓ Hợp lệ";
  return !loi;
}

quyTac.forEach((_, input) => {
  input.addEventListener("input", () => {
    kiemTra(input);
    if (input === matKhau && xacNhan.value) kiemTra(xacNhan);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  [...quyTac.keys()].forEach(kiemTra);
});
