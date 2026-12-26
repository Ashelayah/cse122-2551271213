const phepTinh = document.querySelector(".phep-tinh");
const ketQua = document.querySelector(".ket-qua");
let bieuThuc = "";
let daTinh = false;

function tinh(chuoi) {
  const tokens = chuoi.match(/\d*\.?\d+\.?|\S/g) || [];
  let i = 0;

  function tong() {
    let value = tich();
    while (tokens[i] === "+" || tokens[i] === "−") {
      value = tokens[i++] === "+" ? value + tich() : value - tich();
    }
    return value;
  }

  function tich() {
    let value = thuaSo();
    while (tokens[i] === "×" || tokens[i] === "÷") {
      value = tokens[i++] === "×" ? value * thuaSo() : value / thuaSo();
    }
    return value;
  }

  function thuaSo() {
    if (tokens[i] === "−") {
      i++;
      return -thuaSo();
    }
    let value;
    if (tokens[i] === "(") {
      i++;
      value = tong();
      if (tokens[i++] !== ")") return NaN;
    } else {
      value = Number(tokens[i++]);
    }
    while (tokens[i] === "%") {
      i++;
      value /= 100;
    }
    return value;
  }

  const result = tong();
  return i === tokens.length ? result : NaN;
}

function ngoac() {
  const mo = bieuThuc.split("(").length - bieuThuc.split(")").length;
  return mo > 0 && /[\d.%)]$/.test(bieuThuc) ? ")" : "(";
}

function nhan(phim) {
  if (phim === "C") {
    bieuThuc = "";
    ketQua.textContent = "0";
    daTinh = false;
  } else if (phim === "=") {
    if (!bieuThuc) return;
    const result = tinh(bieuThuc);
    ketQua.textContent = Number.isFinite(result) ? Number(result.toPrecision(12)) : "Lỗi";
    daTinh = true;
  } else {
    if (daTinh) {
      const noiTiep = /^[+−×÷%]$/.test(phim) && ketQua.textContent !== "Lỗi";
      bieuThuc = noiTiep ? ketQua.textContent.replace("-", "−") : "";
      if (noiTiep && bieuThuc.includes("e")) bieuThuc = "";
      daTinh = false;
    }
    if (phim === "( )") phim = ngoac();
    if (phim === "." && /\.\d*$/.test(bieuThuc)) return;
    bieuThuc += phim;
  }
  phepTinh.textContent = bieuThuc;
}

document.querySelector(".luoi-phim").addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") nhan(e.target.textContent);
});

document.addEventListener("keydown", (e) => {
  const map = { "*": "×", "/": "÷", "-": "−", Enter: "=", Escape: "C", "(": "( )", ")": "( )" };
  const phim = map[e.key] || e.key;
  if (/^([0-9.+×÷−%=C]|\( \))$/.test(phim)) {
    e.preventDefault();
    nhan(phim);
  }
});
