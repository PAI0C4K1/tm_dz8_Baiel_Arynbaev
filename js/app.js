const monthsContainer = document.querySelector(".monthContainer");
const bg = document.querySelector(".bg");

const seasonsMonth = {
    winter: ["December", "January", "February"],
    spring: ["March", "April", "May"],
    summer: ["June", "July", "August"],
    autumn: ["September", "October", "November"],
};

document.querySelectorAll(".seasonBlock").forEach(btn => {
    btn.onclick = () => {

        const seasonId = btn.id;

        bg.className = "bg";
        bg.classList.add(`bg-${seasonId}`);

        monthsContainer.innerHTML = "";

        seasonsMonth[seasonId].forEach(month => {
            const div = document.createElement("div");
            div.classList.add("month");
            div.textContent = month;
            monthsContainer.appendChild(div);
        });

    };
});