// 1. Tugma yaratish va stil berish
const btn = document.createElement('button');
btn.innerText = "Meni bosib ko'r!";
btn.style = "position:fixed; padding:10px 20px; cursor:pointer; transition:0.2s;";
document.body.appendChild(btn);

// 2. Sichqoncha yaqinlashganda qochish funksiyasi
btn.addEventListener('mouseover', () => {
  // 3. Tasodifiy yangi koordinatalarni hisoblash
  const x = Math.random() * (window.innerWidth - btn.offsetWidth);
  const y = Math.random() * (window.innerHeight - btn.offsetHeight);
  
  // 4. Tugmani yangi joyga ko'chirish
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
  btn.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 50%)`;
});

// 5. Agar tasodifan bosib olsa (tabriklash)
btn.onclick = () => alert("Qoyil! Siz uddaladingiz! 🎉");
