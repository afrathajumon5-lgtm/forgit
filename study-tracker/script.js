let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let taskFilter="all";
subjects.forEach(subject => {
    if (!subject.tasks) {
        subject.tasks = [];
    }
});
function saveSubjects() {
    localStorage.setItem("subjects", JSON.stringify(subjects));
}
function updateDashboard() {
    document.getElementById("totalCount").textContent = subjects.length;

    let completed = subjects.filter(subject => subject.completed).length;

    document.getElementById("completedCount").textContent = completed;
    document.getElementById("pendingCount").textContent = subjects.length - completed;

    let percentage = 0;

    if (subjects.length > 0) {
        percentage = Math.round((completed / subjects.length) * 100);
    }

    document.getElementById("progressFill").style.width = percentage + "%";

    document.getElementById("progressText").textContent = percentage + "% Completed";
}
function displaySubjects() {
    let list = document.getElementById("subjectList");
    list.innerHTML = "";
    if (subjects.length === 0) {
    let emptyMessage = document.createElement("li");
   emptyMessage.className="empty-message";
    emptyMessage.textContent = "No subjects yet! Add your first subject 😊";
    list.appendChild(emptyMessage);
    updateDashboard();
    return;
}

    subjects.forEach((subject, index) => {
        let li = document.createElement("li");

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = subject.completed;

        // Subject text
        let subjectText = document.createElement("span");
        subjectText.textContent = subject.name;

        if (subject.completed) {
            subjectText.classList.add("completed");
            
        }

        checkbox.onchange = function () {
            subjects[index].completed = checkbox.checked;
            saveSubjects();
            displaySubjects();
        };

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function () {
            subjects.splice(index, 1);
            saveSubjects();
            displaySubjects();
        };
// Edit button
let editBtn = document.createElement("button");
editBtn.textContent = "Edit";

editBtn.onclick = function () {
    let newName = prompt("Enter new subject name:", subject.name);

    if (newName !== null && newName.trim() !== "") {
        subjects[index].name = newName.trim();
        saveSubjects();
        displaySubjects();
    }
};
        li.appendChild(checkbox);
li.appendChild(subjectText);
li.appendChild(editBtn);
li.appendChild(deleteBtn);
// Task section
let taskSection = document.createElement("div");
taskSection.className = "task-section";

let taskList = document.createElement("ul");
if (subject.tasks.length === 0) {
    let emptyTask = document.createElement("li");
    emptyTask.textContent = "No tasks yet. Add your first task!";
    taskList.appendChild(emptyTask);
}

subject.tasks.forEach((task, taskIndex) => {
    if (taskFilter === "pending" && task.completed) {
    return;
}

if (taskFilter === "completed" && !task.completed) {
    return;
}
    let taskItem = document.createElement("li");

    let taskCheckbox = document.createElement("input");
    taskCheckbox.type = "checkbox";
    taskCheckbox.checked = task.completed;

    let taskText = document.createElement("span");
    taskText.textContent = task.name;
    if (task.dueDate !== "") {
    let dueDateText = document.createElement("span");

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let due = new Date(task.dueDate + "T00:00:00");
    due.setHours(0, 0, 0, 0);

    if (task.completed) {
        dueDateText.textContent = "Completed";
        dueDateText.className = "status-completed";
    } else if (due < today) {
        dueDateText.textContent = "Overdue";
        dueDateText.className = "status-overdue";
    } else if (due.getTime() === today.getTime()) {
        dueDateText.textContent = "Due Today";
        dueDateText.className = "status-today";
    } else {
        dueDateText.textContent = "Upcoming";
        dueDateText.className = "status-upcoming";
    }

    taskItem.appendChild(dueDateText);
}
    if (task.completed) {
        taskText.classList.add("completed");
    }

    taskCheckbox.onchange = function () {
      subjects[index].tasks[taskIndex].completed = taskCheckbox.checked;

// Check whether all tasks are completed
let allTasksCompleted = subjects[index].tasks.every(task => task.completed);

if (subjects[index].tasks.length > 0 && allTasksCompleted) {
    subjects[index].completed = true;
} else {
    subjects[index].completed = false;
}

saveSubjects();
displaySubjects();
    }
// Edit Task button
// Edit Task button
let editTaskBtn = document.createElement("button");
editTaskBtn.textContent = "Edit";

editTaskBtn.onclick = function () {
    let newTaskName = prompt("Edit task name:", task.name);

    if (newTaskName === null || newTaskName.trim() === "") {
        return;
    }

    let newDueDate = prompt("Enter new due date (YYYY-MM-DD):", task.dueDate);

    if (newDueDate !== null) {
        subjects[index].tasks[taskIndex].name = newTaskName.trim();
        subjects[index].tasks[taskIndex].dueDate = newDueDate.trim();

        saveSubjects();
        displaySubjects();
    }
};

taskItem.appendChild(editTaskBtn);
    taskItem.appendChild(taskCheckbox);
taskItem.appendChild(taskText);

// Delete Task button
let deleteTaskBtn = document.createElement("button");
deleteTaskBtn.textContent = "Delete";

deleteTaskBtn.onclick = function () {
    subjects[index].tasks.splice(taskIndex, 1);
    saveSubjects();
    displaySubjects();
};

taskItem.appendChild(deleteTaskBtn);
taskList.appendChild(taskItem);
});

let taskInput = document.createElement("input");
taskInput.type = "text";
taskInput.placeholder = "Enter a study task...";
let dateInput = document.createElement("input");
dateInput.type = "date";

let taskButton = document.createElement("button");
taskButton.textContent = "Add Task";

taskButton.onclick = function () {
    let taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Enter a task first!");
        return;
    }

    subjects[index].tasks.push({
        name: taskName,
        completed: false,
        dueDate: dateInput.value
    });

    saveSubjects();
    displaySubjects();
};

taskSection.appendChild(taskList);
taskSection.appendChild(taskInput);
taskSection.appendChild(dateInput);
taskSection.appendChild(taskButton);

li.appendChild(taskSection);

list.appendChild(li);
    });
    updateDashboard();
}

function addSubject() {
    let input = document.getElementById("subjectInput");
    let subject = input.value.trim();

    if (subject === "") {
        alert("Please enter a subject name!");
        return;
    }

    subjects.push({
        name: subject,
        completed: false,
        tasks:[]
    });

    saveSubjects();
    displaySubjects();

    input.value = "";
}

// Load saved subjects when page opens
displaySubjects();
function searchSubjects() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    let listItems = document.querySelectorAll("#subjectList li");

    listItems.forEach(item => {
        let subjectName = item.querySelector("span").textContent.toLowerCase();

        if (subjectName.includes(searchValue)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
}
function clearAllSubjects() {
    if (confirm("Are you sure you want to delete all subjects?")) {
        subjects = [];
        saveSubjects();
        displaySubjects();
    }
}

function setTaskFilter(filter) {
    taskFilter = filter;
    displaySubjects();
}



// Pomodoro Timer

let timerSeconds = 25 * 60;
let selectedMinutes = 25;
let timerInterval = null;
let currentMode = "Focus Time";
let completedSessions = Number(localStorage.getItem("completedSessions"))||0;

// Daily Study Statistics

let today = new Date().toLocaleDateString();

let todaySessions = Number(
    localStorage.getItem("todaySessions_" + today)
) || 0;

let todayStudyMinutes = Number(
    localStorage.getItem("todayStudyMinutes_" + today)
) || 0;

function updateStudyStatistics() {
    document.getElementById("todaySessions").textContent =
        todaySessions;

    document.getElementById("todayStudyTime").textContent =
        todayStudyMinutes + " min";

    document.getElementById("totalSessions").textContent =
        completedSessions;
}

updateStudyStatistics();

function updateTimerDisplay() {
    let minutes = Math.floor(timerSeconds / 60);
    let seconds = timerSeconds % 60;

    document.getElementById("timerDisplay").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
            let progress = timerSeconds / (selectedMinutes * 60);

    let circumference = 2 * Math.PI * 85;

    let offset = circumference * (1 - progress);

    document.getElementById("timerProgress").style.strokeDashoffset =
        offset;
}

function setTimer(minutes, mode) {
    clearInterval(timerInterval);
    timerInterval = null;

    selectedMinutes = minutes;
    currentMode = mode;
    timerSeconds = minutes * 60;

    updateTimerDisplay();

    document.getElementById("timerStatus").textContent =
        mode + " selected!";
}

function startTimer() {
    if (timerInterval !== null) return;

    document.getElementById("timerStatus").textContent =
        currentMode + " in progress!";

    timerInterval = setInterval(function () {
        timerSeconds--;
        updateTimerDisplay();

        if (timerSeconds <= 0) {
            playTimerSound();
            clearInterval(timerInterval);
            timerInterval = null;

            if (currentMode === "Focus Time") {
                completedSessions++;
todaySessions++;
todayStudyMinutes += selectedMinutes;
const studyDate = new Date().toLocaleDateString();

if (!studyDays.includes(studyDate)) {
    studyDays.push(studyDate);
    localStorage.setItem("studyDays", JSON.stringify(studyDays));
}
console.log("Saved Study Days:", studyDays);
updateStudyStreak();
localStorage.setItem("completedSessions", completedSessions);

localStorage.setItem(
    "todaySessions_" + today,
    todaySessions
);

localStorage.setItem(
    "todayStudyMinutes_" + today,
    todayStudyMinutes
);

document.getElementById("sessionCount").textContent =
    completedSessions;

updateStudyStatistics();
updateWeeklyChart();
updateGoalProgress();
updateAchievements();

                if (completedSessions % 4 === 0) {
                    document.getElementById("timerStatus").textContent =
                        "Great work! Time for a Long Break! 🎉";

                    alert("Focus session completed! Take a 15-minute break.");
                    setTimer(15, "Long Break");
                } else {
                    document.getElementById("timerStatus").textContent =
                        "Great work! Time for a Short Break! 🎉";

                    alert("Focus session completed! Take a 5-minute break.");
                    setTimer(5, "Short Break");
                }
            } else {
                document.getElementById("timerStatus").textContent =
                    "Break completed! Ready to focus again? 📚";

                alert("Break completed! Time to focus.");
                setTimer(25, "Focus Time");
            }
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    document.getElementById("timerStatus").textContent =
        "Timer paused.";
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    timerSeconds = selectedMinutes * 60;
    updateTimerDisplay();

    document.getElementById("timerStatus").textContent =
        "Ready for " + currentMode + "?";
}
document.getElementById("sessionCount").textContent =
    completedSessions;
updateTimerDisplay();

function playTimerSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);

    oscillator.start();

    gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.8
    );

    oscillator.stop(audioContext.currentTime + 0.8);
}

// Weekly Study Chart

function updateWeeklyChart() {
    const chart = document.getElementById("weeklyChart");
    chart.innerHTML = "";

    const todayDate = new Date();
    const dayOfWeek = todayDate.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

    const weekStart = new Date(todayDate);
    weekStart.setDate(todayDate.getDate() + mondayOffset);

    let weeklyData = [];

    for (let i = 0; i < 7; i++) {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + i);

        const dateKey = date.toLocaleDateString();

        const minutes = Number(
            localStorage.getItem("todayStudyMinutes_" + dateKey)
        ) || 0;

        weeklyData.push({
            day: date.toLocaleDateString("en-US", {
                weekday: "short"
            }),
            minutes: minutes
        });
    }
    const totalWeeklyMinutes = weeklyData.reduce(
    (total, item) => total + item.minutes,
    0
);

document.getElementById("weeklyTotal").textContent =
    "Weekly Total: " + totalWeeklyMinutes + " min";
    const maxMinutes = Math.max(
        ...weeklyData.map(item => item.minutes),
        60
    );

    weeklyData.forEach(item => {
        const dayColumn = document.createElement("div");
        dayColumn.className = "chart-day";

        const value = document.createElement("strong");
        value.textContent = item.minutes + " min";

        const bar = document.createElement("div");
        bar.className = "chart-bar";
        bar.style.height =
            Math.max((item.minutes / maxMinutes) * 130, 4) + "px";

        const label = document.createElement("span");
        label.textContent = item.day;

        dayColumn.appendChild(value);
        dayColumn.appendChild(bar);
        dayColumn.appendChild(label);

        chart.appendChild(dayColumn);
    });
}

updateWeeklyChart();
// Daily Study Goal

let dailyGoal = Number(localStorage.getItem("dailyGoal")) || 0;

function setStudyGoal() {
    const input = document.getElementById("goalInput");
    const goal = Number(input.value);

    if (goal <= 0 || !Number.isFinite(goal)) {
        alert("Please enter a valid study goal!");
        return;
    }

    dailyGoal = goal;
    localStorage.setItem("dailyGoal", dailyGoal);

    input.value = "";
    updateGoalProgress();
}

function updateGoalProgress() {
    document.getElementById("goalText").textContent =
        dailyGoal > 0 ? "Daily Goal: " + dailyGoal + " min" : "Daily Goal: Not Set";

    const percentage = dailyGoal > 0
        ? Math.min((todayStudyMinutes / dailyGoal) * 100, 100)
        : 0;

    document.getElementById("goalProgressFill").style.width =
        percentage + "%";

    document.getElementById("goalStatus").textContent =
        dailyGoal > 0
            ? todayStudyMinutes + " / " + dailyGoal + " min completed (" +
              Math.round(percentage) + "%)"
            : "Set your goal to get started!";
}

updateGoalProgress();
// Study Streak Tracker

let studyDays = JSON.parse(
    localStorage.getItem("studyDays")
) || [];

function updateStudyStreak() {
    const today = new Date();
    let checkDate = new Date(today);

    const todayKey = today.toLocaleDateString();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayKey = yesterday.toLocaleDateString();

    if (!studyDays.includes(todayKey) &&
        !studyDays.includes(yesterdayKey)) {
        document.getElementById("streakCount").textContent = 0;
        document.getElementById("streakMessage").textContent =
            "Start your study streak today!";
        return;
    }

    if (!studyDays.includes(todayKey)) {
        checkDate = yesterday;
    }

    let streak = 0;

    while (studyDays.includes(checkDate.toLocaleDateString())) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
    }

    document.getElementById("streakCount").textContent = streak;

    document.getElementById("streakMessage").textContent =
        "Amazing! Keep your " + streak + "-day streak going! 🔥";
}

updateStudyStreak();
// Achievement Badges

const achievements = [
    {
        name: "First Focus",
        description: "Complete 1 focus session",
        icon: "🌱",
        target: 1
    },
    {
        name: "Getting Consistent",
        description: "Complete 5 focus sessions",
        icon: "🔥",
        target: 5
    },
    {
        name: "Study Star",
        description: "Complete 10 focus sessions",
        icon: "⭐",
        target: 10
    },
    {
        name: "Study Champion",
        description: "Complete 25 focus sessions",
        icon: "👑",
        target: 25
    }
];

function updateAchievements() {
    const container = document.getElementById("achievementContainer");
    container.innerHTML = "";

    achievements.forEach(badge => {
        const unlocked = completedSessions >= badge.target;

        const badgeElement = document.createElement("div");
        badgeElement.className = unlocked
            ? "achievement-badge"
            : "achievement-badge locked";

        badgeElement.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <h3>${badge.name}</h3>
            <p>${unlocked ? "Unlocked! 🎉" : badge.description}</p>
        `;

        container.appendChild(badgeElement);
    });
}

updateAchievements();
// Export Study Report

function exportStudyReport() {
    const report = `
MY STUDY TRACKER REPORT
========================

Generated: ${new Date().toLocaleDateString()}

DAILY STATISTICS
----------------
Today's Sessions: ${todaySessions}
Today's Study Time: ${todayStudyMinutes} minutes
Total Focus Sessions: ${completedSessions}

STUDY GOAL
----------
Daily Goal: ${dailyGoal} minutes

STUDY STREAK
------------
Current Streak: ${document.getElementById("streakCount").textContent} days

ACHIEVEMENTS
------------
${achievements
    .filter(badge => completedSessions >= badge.target)
    .map(badge => badge.icon + " " + badge.name)
    .join("\n") || "No achievements unlocked yet"}

STUDY DAYS
----------
${studyDays.join("\n")}
`;

    const blob = new Blob([report], {
        type: "text/plain"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "My_Study_Report.txt";
    link.click();

    URL.revokeObjectURL(link.href);
}
// Study Calendar

let calendarDate = new Date();

function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    document.getElementById("calendarMonth").textContent =
        calendarDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    const grid = document.getElementById("calendarGrid");
    grid.innerHTML = "";

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    weekdays.forEach(day => {
        const heading = document.createElement("div");
        heading.className = "calendar-day weekday";
        heading.textContent = day;
        grid.appendChild(heading);
    });

    for (let i = 0; i < firstDay; i++) {
        grid.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= totalDays; day++) {
        const date = new Date(year, month, day);
        const dateKey = date.toLocaleDateString();

        const dayElement = document.createElement("div");
        dayElement.className = "calendar-day";
        dayElement.textContent = day;

        if (studyDays.includes(dateKey)) {
            dayElement.classList.add("studied");
            dayElement.title = "Study completed!";
        }

        if (dateKey === new Date().toLocaleDateString()) {
            dayElement.classList.add("today");
        }

        grid.appendChild(dayElement);
    }
}

function changeMonth(direction) {
    calendarDate.setMonth(calendarDate.getMonth() + direction);
    renderCalendar();
}

renderCalendar();
function showSection(sectionId) {
    document.querySelectorAll(".tab-section").forEach(section => {
        section.classList.remove("active");
    });

    if (sectionId === "overview") {
        document.getElementById("overview").classList.add("active");
        document.getElementById("overview-tasks").classList.add("active");
    } else {
        document.getElementById(sectionId).classList.add("active");
    }

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = document.querySelector(
        `.nav-btn[onclick="showSection('${sectionId}')"]`
    );

    if (activeButton) activeButton.classList.add("active");
}