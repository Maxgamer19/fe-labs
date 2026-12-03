// Варіант 2: номер елемента = (2 mod 10) + 1 = 3

//Завдання1:

const el3 = document.getElementById("element3");
let el3Clicked = false;

el3.onclick = function () {
    if (!el3Clicked) {
        el3.style.backgroundColor = "blue";
        el3.style.color = "white";
    } else {
        el3.style.backgroundColor = "yellow";
        el3.style.color = "black";
    }
    el3Clicked = !el3Clicked;
};

const el4 = document.querySelector(".element4");
let el4Clicked = false;

el4.onclick = function () {
    if (!el4Clicked) {
        el4.style.backgroundColor = "green";
        el4.style.color = "white";
    } else {
        el4.style.backgroundColor = "orange";
        el4.style.color = "black";
    }
    el4Clicked = !el4Clicked;
};

//Завдання2:

const imageBox = document.getElementById("imageBox");
const step = 50; 

function getImage() {
    return document.getElementById("cityImage");
}

document.getElementById("addBtn").onclick = function () {
    if (getImage() != null) {
        alert("Зображення вже є на сторінці");
        return;
    }

    const link = document.createElement("a");
    link.href = "https://miskrada-ks.gov.ua/";
    link.target = "_blank";

    const img = document.createElement("img");
    img.id = "cityImage";
    img.src = "img/kherson.jpg";
    img.alt = "Фото міста Херсон";
    img.width = 600;

    link.appendChild(img);
    imageBox.appendChild(link);
};

document.getElementById("biggerBtn").onclick = function () {
    const img = getImage();
    if (img == null) {
        alert("Спочатку додайте зображення");
        return;
    }
    img.width = img.width + step;
};

document.getElementById("smallerBtn").onclick = function () {
    const img = getImage();
    if (img == null) {
        alert("Спочатку додайте зображення");
        return;
    }
    if (img.width - step >= 100) {
        img.width = img.width - step;
    }
};

document.getElementById("deleteBtn").onclick = function () {
    imageBox.innerHTML = "";
};
