const form = document.getElementById("myForm");
const errorText = document.getElementById("errorText");

//Поле та перевірка введених даних
const fields = [
    { id: "pib", name: "ПІБ", regex: /^[А-ЯІЇЄҐ][а-яіїєґ']+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/ },
    { id: "group", name: "Група", regex: /^[А-ЯІЇЄҐ]{2}-\d{2}$/ },
    { id: "phone", name: "Телефон", regex: /^(\(\d{3}\)|\d{3})-\d{3}-\d{2}-\d{2}$/ },
    { id: "idcard", name: "ID-card", regex: /^[А-ЯІЇЄҐ]{2} №\d{6}$/ },
    { id: "faculty", name: "Факультет", regex: /^[А-ЯІЇЄҐ]{4}$/ }
];

form.addEventListener("submit", function (event) {
    event.preventDefault(); // щоб сторінка не перезавантажувалась

    let allCorrect = true;
    let result = "";

    for (let i = 0; i < fields.length; i++) {
        const input = document.getElementById(fields[i].id);
        const value = input.value.trim();

        if (fields[i].regex.test(value)) {
            input.classList.remove("error");
            result += `<p><b>${fields[i].name}:</b> ${value}</p>`;
        } else {
            input.classList.add("error");
            allCorrect = false;
        }
    }

    if (!allCorrect) {
        errorText.textContent = "Поля з помилками виділені червоним";
        return;
    }

    errorText.textContent = "";

    // нове вікно з введеними даними
    const newWindow = window.open("", "", "width=400,height=350");
    newWindow.document.write(`
        <html>
        <head><meta charset="UTF-8"><title>Введені дані</title></head>
        <body style="font-family: Arial, sans-serif; padding: 15px;">
            <h3>Введені дані</h3>
            ${result}
        </body>
        </html>
    `);
    newWindow.document.close();
});



const table = document.getElementById("myTable");
const palette = document.getElementById("palette");
const variant = 2;

let num = 1;
for (let i = 0; i < 6; i++) {
    const row = table.insertRow();
    for (let j = 0; j < 6; j++) {
        const cell = row.insertCell();
        cell.textContent = num;
        num++;
    }
}

const cells = table.getElementsByTagName("td");
const myCell = cells[variant - 1];
myCell.classList.add("variant");

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

myCell.addEventListener("mouseover", function () {
    myCell.style.backgroundColor = randomColor();
});

myCell.addEventListener("click", function () {
    myCell.style.backgroundColor = palette.value;
});

myCell.addEventListener("dblclick", function () {
    const colIndex = myCell.cellIndex;
    for (let i = 0; i < table.rows.length; i++) {
        table.rows[i].cells[colIndex].style.backgroundColor = palette.value;
    }
});
