const loadBtn = document.getElementById("loadBtn");
const statusText = document.getElementById("status");
const usersBlock = document.getElementById("users");

loadBtn.addEventListener("click", function () {
    statusText.textContent = "Завантаження...";

    fetch("https://randomuser.me/api/?results=5")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            usersBlock.innerHTML = "";
            data.results.forEach(function (user) {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <img src="${user.picture.large}" alt="Фото користувача">
                    <p><b>Cell:</b> ${user.cell}</p>
                    <p><b>City:</b> ${user.location.city}</p>
                    <p><b>Country:</b> ${user.location.country}</p>
                    <p><b>Postcode:</b> ${user.location.postcode}</p>
                `;
                usersBlock.appendChild(card);
            });

            statusText.textContent = "Успішно!";
        })
        .catch(function (error) {
            statusText.textContent = "Помилка завантаження :(";
            console.log(error);
        });
});
