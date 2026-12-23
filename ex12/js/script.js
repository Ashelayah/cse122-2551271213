const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const hienThiNam = document.getElementById("hien-thi-nam");
const hienThiThang = document.getElementById("hien-thi-thang");
const hienThiNgay = document.getElementById("hien-thi-ngay");
const hienThiThu = document.getElementById("hien-thi-thu");
const loiChao = document.getElementById("loi-chao");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const boDinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

function hienThiLoi(noiDung) {
  thongBaoLoi.textContent = noiDung;
  thongBaoLoi.classList.add("hien");
}

function anLoi() {
  thongBaoLoi.textContent = "";
  thongBaoLoi.classList.remove("hien");
}

function inLich(ngay, thang, nam) {
  if (
    !Number.isInteger(ngay) ||
    !Number.isInteger(thang) ||
    !Number.isInteger(nam) ||
    ngay < 1 ||
    ngay > 31 ||
    thang < 1 ||
    thang > 12 ||
    nam < 1 ||
    nam > 9999
  ) {
    hienThiLoi("Vui lòng nhập Ngày (1–31), Tháng (1–12) và Năm (1–9999) hợp lệ.");
    return;
  }

  const ngayDuocChon = new Date(nam, thang - 1, ngay);
  ngayDuocChon.setFullYear(nam, thang - 1, ngay);

  const hopLe =
    ngayDuocChon.getFullYear() === nam &&
    ngayDuocChon.getMonth() === thang - 1 &&
    ngayDuocChon.getDate() === ngay;

  if (!hopLe) {
    hienThiLoi(`Ngày ${ngay}/${thang}/${nam} không tồn tại. Vui lòng kiểm tra lại.`);
    return;
  }

  anLoi();
  hienThiNam.textContent = String(nam);
  hienThiThang.textContent = `Tháng ${thang}`;
  hienThiNgay.textContent = String(ngay);
  hienThiThu.textContent = boDinhDangThu.format(ngayDuocChon);
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  inLich(ngay, thang, nam);
  capNhatLoiChao();
});

// Khởi tạo giao diện khi trang vừa tải
capNhatLoiChao();
inLich(Number(inputNgay.value), Number(inputThang.value), Number(inputNam.value));
