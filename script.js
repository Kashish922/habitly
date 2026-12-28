
// function saveHabits() {
   function saveHabits() {
    try {
        localStorage.setItem("habits", JSON.stringify(habits));
    } catch (error) {
        console.error("Unable to save habits:", error);
    }
}

function loadHabits() {
    try {
        const savedHabits = localStorage.getItem("habits");

        if (savedHabits) {
            const parsedHabits = JSON.parse(savedHabits);

            if (Array.isArray(parsedHabits)) {
                habits = parsedHabits;
            }
        }
    } catch (error) {
        console.error("Unable to load habits:", error);
    }
}
let habits = [
    {
        id: 1,
        name: "Read Books",
        emoji: "📚",
        completedDates: []
    },
    {
        id: 2,
        name: "Drink Water",
        emoji: "💧",
        completedDates: []
    },
    {
        id: 3,
        name: "Exercise",
        emoji: "🏃",
        completedDates: []
    },
    {
        id: 4,
        name: "Meditation",
        emoji: "🧘",
        completedDates: []
    },
    {
        id: 5,
        name: "Journaling",
        emoji: "📝",
        completedDates: []
    }
];

function renderHabits() {
    const habitGrid = document.getElementById("habitGrid");

    const today = new Date().toLocaleDateString("en-CA");

    habitGrid.innerHTML = habits.map(habit => {
        const isCompleted = habit.completedDates.includes(today);

        return `
            <div class="habit-card">
                <div class="habit-emoji">${habit.emoji}</div>
                <h3>${habit.name}</h3>

                <button 
                    class="complete-btn"
                    onclick="toggleHabit(${habit.id})">
                    ${isCompleted ? "✓ Completed" : "Complete"}
                </button>
                <button 
    class="delete-btn"
    onclick="deleteHabit(${habit.id})">
    🗑 Delete
</button>
            </div>
        `;
    }).join("");
    updateSummary();
}
loadHabits();
renderHabits();


function toggleHabit(id) {
    const today = new Date().toLocaleDateString("en-CA");

    const habit = habits.find(h => h.id === id);

    if (habit.completedDates.includes(today)) {
        habit.completedDates = habit.completedDates.filter(
            date => date !== today
        );
    } else {
        habit.completedDates.push(today);
    }
     
    saveHabits();
    renderHabits();
}
function updateSummary() {

    const today = new Date().toLocaleDateString("en-CA");

    const total = habits.length;

    const completed = habits.filter(habit =>
        habit.completedDates.includes(today)
    ).length;

    document.getElementById("totalHabits").textContent = total;

    document.getElementById("completedToday").textContent =
        `${completed}/${total}`;
}
function deleteHabit(id) {
    const confirmDelete = confirm("Are you sure you want to delete this habit?");

    if (confirmDelete) {
        habits = habits.filter(habit => habit.id !== id);

        saveHabits();

        renderHabits();
    }
}


const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitMessage = document.getElementById("habitMessage");

function addHabit() {
    const habitName = habitInput.value.trim();

    // Check empty input
    if (habitName === "") {
        habitMessage.textContent = "Please enter a habit name!";
        return;
    }

    // Check duplicate habit
    const alreadyExists = habits.some(
        habit => habit.name.toLowerCase() === habitName.toLowerCase()
    );

    if (alreadyExists) {
        habitMessage.textContent = "This habit already exists!";
        return;
    }

    // Add new habit
    const newHabit = {
        id: Date.now(),
        name: habitName,
        emoji: "selectedEmoji",
        completedDates: []
    };

    habits.push(newHabit);
    saveHabits();

    renderHabits();

    habitInput.value = "";
    habitMessage.textContent = "Habit added successfully!";

    selectedEmoji = "⭐";

emojiOptions.forEach(btn => {
    btn.classList.remove("selected");
});

emojiOptions[0].classList.add("selected");
}

// Button click
addHabitBtn.addEventListener("click", addHabit);

// Enter key
habitInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addHabit();
    }
});

let selectedEmoji = "⭐";

const emojiOptions = document.querySelectorAll(".emoji-option");

emojiOptions.forEach(button => {
    button.addEventListener("click", function() {

        selectedEmoji = this.textContent;

        emojiOptions.forEach(btn => {
            btn.classList.remove("selected");
        });

        this.classList.add("selected");
    });
});

async function getDailyQuote() {
    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        const data = await response.json();

        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;

    } catch (error) {
        quoteText.textContent = "Small steps every day lead to big results.";
        quoteAuthor.textContent = "— Habitly";
    }
}

getDailyQuote();
