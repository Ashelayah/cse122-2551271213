// 1. Dữ liệu: mảng gồm 6 đối tượng
const kyQuan = [
  { ten: "Vịnh Hạ Long", anh: "1-vinh-ha-long.jpg",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh." },
  { ten: "Hang Sơn Đoòng", anh: "2-son-doong.jpg",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình." },
  { ten: "Thác Bản Giốc", anh: "3-thac-ban-gioc.jpg",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng." },
  { ten: "Fansipan", anh: "4-fansipan.jpg",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai." },
  { ten: "Đồng bằng sông Cửu Long", anh: "5-mekong.jpg",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam." },
  { ten: "Động Phong Nha", anh: "6-phong-nha.jpg",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới." }
];

// 2. Tìm khung lưới trong HTML
const luoi = document.querySelector(".luoi-ky-quan");

// 3. Tạo một thẻ cho mỗi phần tử trong mảng
kyQuan.forEach(function (item, index) {
  const the = document.createElement("article");
  the.className = "the";

  // index bắt đầu từ 0 nên phải cộng 1
  the.innerHTML = `
    <img src="images/${item.anh}" alt="${item.ten}">
    <h2>${index + 1}. ${item.ten}</h2>
    <p>${item.moTa}</p>
  `;

  luoi.appendChild(the);
});
