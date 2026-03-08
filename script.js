let compliments = [
    "С 8 Марта! Здоровья, счастья, любви",
    "С 8 Марта! Спасибо за все!",
    "Самой красивой маме с 8 марта!",
];


function generate() {
    let compliment = compliments[Math.floor(Math.random() * compliments.length)];
    document.getElementById("output").innerText = compliment;
}
