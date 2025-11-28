// Array to store all birthdays
let birthdays = [];

function updateCalendar() {
    const today = new Date();

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    document.getElementById("day").textContent = days[today.getDay()];
    document.getElementById("date").textContent = today.getDate();
    document.getElementById("month-year").textContent =
        `${months[today.getMonth()]} ${today.getFullYear()}`;
}

updateCalendar();

function createMonthCalendar() {
    const calendarDiv = document.getElementById("fullCalendar");
    calendarDiv.innerHTML = "";

    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
        const dayDiv = document.createElement("div");
        dayDiv.textContent = day;

        // Highlight birthdays
        birthdays.forEach(bday => {
            const bdayDate = new Date(bday);
            if (bdayDate.getDate() === day && bdayDate.getMonth() === month) {
                dayDiv.classList.add("birthday");
            }
        });

        calendarDiv.appendChild(dayDiv);
    }
}

function checkBirthdayToday() {
    const today = new Date();
    const msgDiv = document.getElementById("birthdayMessage");
    msgDiv.style.display = "none";

    birthdays.forEach(bday => {
        const bdayDate = new Date(bday);
        if (today.getDate() === bdayDate.getDate() && today.getMonth() === bdayDate.getMonth()) {
            msgDiv.textContent = "🎉 Happy Birthday! 🎉";
            msgDiv.classList.add("rainbowText");
            msgDiv.style.display = "block";
        }
    });
}

// Add birthday
document.getElementById("setBirthday").addEventListener("click", () => {
    const input = document.getElementById("birthday").value;
    if (input) {
        birthdays.push(input);
        createMonthCalendar();
        checkBirthdayToday();
        alert("Birthday added! 🎉");
        document.getElementById("birthday").value = "";
    }
});

// Initialize calendar
createMonthCalendar();
checkBirthdayToday();