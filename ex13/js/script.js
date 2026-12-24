const dongHo = document.getElementById('dong-ho');
const loiChao = document.getElementById('loi-chao');

function taoAnhSo(so) {
  const chuc = Math.floor(so / 10);
  const donVi = so % 10;
  return (
    `<img src="images/0${chuc}.gif" alt="${chuc}">` +
    `<img src="images/0${donVi}.gif" alt="${donVi}">`
  );
}

function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const dauHaiCham = '<img src="images/haicham.gif" alt=":">';
  dongHo.innerHTML =
    taoAnhSo(gio) + dauHaiCham + taoAnhSo(phut) + dauHaiCham + taoAnhSo(giay);

  if (gio >= 5 && gio < 12) {
    loiChao.textContent = 'Chào buổi sáng!';
  } else if (gio >= 12 && gio < 18) {
    loiChao.textContent = 'Chào buổi chiều!';
  } else {
    loiChao.textContent = 'Chào buổi tối!';
  }
}

capNhat();
setInterval(capNhat, 1000);