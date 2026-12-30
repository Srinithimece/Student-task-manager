
// LOGIN FUNCTION

function loginUser() {

    const email = document.getElementById("email").value.trim().toLowerCase();

    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    if (email === "" || password === "") {

        message.innerText = "Please enter your email and password.";
        message.style.color = "red";
        return;
    }

    // Get registered users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check whether email is registered
    const user = users.find(function(item) {
        return item.email.toLowerCase() === email;
    });

    if (!user) {

        message.innerText = "Email is not registered. Please register first!";
        message.style.color = "red";
        return;
    }

    // Check password
    if (user.password !== password) {

        message.innerText = "Incorrect password. Please try again!";
        message.style.color = "red";
        return;
    }

    // Successful login
    localStorage.setItem("userName", user.name);
    localStorage.setItem("loggedInUser", user.email);

    message.innerText = "Login Successful!";
    message.style.color = "green";

    setTimeout(function() {
        window.location.href = "dashboard.html";
    }, 1000);

}



// SHOW / HIDE PASSWORD
function togglePassword() {

    let password = document.getElementById("password");
    let toggle = document.getElementById("togglePassword");

    if (password.type === "password") {
        password.type = "text";
        toggle.innerText = "🙈";
    } else {
        password.type = "password";
        toggle.innerText = "👁️";
    }
}

const STORAGE_KEY = "studentTasks";

// Get saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];


// SAVE TASKS
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}


// DISPLAY TASKS
function displayTasks() {

    const container = document.getElementById("taskContainer");
    container.innerHTML = "";

    tasks.forEach(function(task) {

        const taskCard = document.createElement("div");
        taskCard.className = "task-card";
        taskCard.dataset.id = task.id;

        if (task.completed) {
            taskCard.style.background = "#d1fae5";
            taskCard.style.opacity = "0.85";
        }

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = "📚 " + task.title;

        if (task.completed) {
            heading.style.textDecoration = "line-through";
        }

        const dueDate = document.createElement("p");
        dueDate.textContent = "Due: " + task.date;

        const priorityText = document.createElement("span");
        priorityText.textContent = task.priority + " Priority";
        priorityText.style.fontWeight = "bold";

        if (task.priority === "High") {
            priorityText.style.color = "red";
        } else if (task.priority === "Medium") {
            priorityText.style.color = "orange";
        } else {
            priorityText.style.color = "green";
        }

        details.appendChild(heading);
        details.appendChild(dueDate);
        details.appendChild(priorityText);

        const buttons = document.createElement("div");
        buttons.className = "buttons";

        const completeButton = document.createElement("button");
        completeButton.className = "complete";
        completeButton.textContent = task.completed
            ? "✔ Completed"
            : "✔ Complete";

        completeButton.disabled = task.completed;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete";
        deleteButton.textContent = "🗑 Delete";

        buttons.appendChild(completeButton);
        buttons.appendChild(deleteButton);

        taskCard.appendChild(details);
        taskCard.appendChild(buttons);

        container.appendChild(taskCard);
    });

    updateStatistics();
}


// ADD TASK
function addTask() {

    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");
    const priorityInput = document.getElementById("priorityInput");

    const title = taskInput.value.trim();
    const date = dateInput.value;
    const priority = priorityInput.value;

    if (title === "" || date === "") {
        alert("Please enter the task and due date.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        date: date,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    dateInput.value = "";
    priorityInput.selectedIndex = 0;
}


// COMPLETE AND DELETE TASKS
document.addEventListener("click", function(event) {

    const completeButton = event.target.closest(".complete");
    const deleteButton = event.target.closest(".delete");

    const card = event.target.closest(".task-card");

    if (!card) {
        return;
    }

    const taskId = Number(card.dataset.id);

    // Complete task
    if (completeButton) {

        const task = tasks.find(function(item) {
            return item.id === taskId;
        });

        if (task && !task.completed) {
            task.completed = true;
            saveTasks();
            displayTasks();
        }
    }

    // Delete task
    if (deleteButton) {

        tasks = tasks.filter(function(item) {
            return item.id !== taskId;
        });

        saveTasks();
        displayTasks();
    }

});


// UPDATE STATISTICS
function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    const emptyMessage = document.getElementById("noTaskMessage");

    if (emptyMessage) {
        emptyMessage.style.display = total === 0 ? "block" : "none";
    }
}


// LOAD SAVED TASKS WHEN DASHBOARD OPENS
displayTasks();
// LOGOUT FUNCTION
function logoutUser() {

    let confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        window.location.href = "login.html";
    }

}
// DISPLAY USER NAME IN DASHBOARD

const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {

    const userName = localStorage.getItem("userName") || "Student";

    welcomeUser.innerText = "Hello, " + userName + " 👋";

}

function registerUser(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("registerMessage");

    const passwordPattern =
        /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/;

    if (!passwordPattern.test(password)) {
        message.innerText =
            "Password needs 6 characters, one number and one special character.";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.innerText = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        message.innerText = "This email is already registered!";
        message.style.color = "red";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));

    message.innerText = "Registration Successful!";
    message.style.color = "green";

    setTimeout(function() {
        window.location.href = "login.html";
    }, 1000);

}
