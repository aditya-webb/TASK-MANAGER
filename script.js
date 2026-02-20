let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const deadlineInput = document.getElementById("deadline");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

/* Save */
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Add Task */
addBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    const deadline = deadlineInput.value;

    if(!title || !deadline){
        alert("Please enter Title and Deadline");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        description,
        deadline,
        completed:false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();

    titleInput.value="";
    descInput.value="";
    deadlineInput.value="";
});

/* Delete */
function deleteTask(id){
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

/* Complete */
function toggleComplete(id){
    tasks = tasks.map(t=>{
        if(t.id === id) t.completed = !t.completed;
        return t;
    });
    saveTasks();
    renderTasks();
}

/* Render Tasks */
function renderTasks(){

    taskList.innerHTML="";

    const now = new Date();

    tasks.forEach(task => {

        const div = document.createElement("div");
        div.className="task";

        if(task.completed) div.classList.add("completed");

        const deadlineDate = new Date(task.deadline);

        if(deadlineDate < now && !task.completed){
            div.style.border="2px solid red";
        }

        div.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || ""}</p>
            <p class="deadline">Deadline: ${deadlineDate.toLocaleString()}</p>

            <div class="actions">
                <button class="complete">✔ Complete</button>
                <button class="delete">🗑 Delete</button>
            </div>
        `;

        div.querySelector(".delete").onclick = ()=> deleteTask(task.id);
        div.querySelector(".complete").onclick = ()=> toggleComplete(task.id);

        taskList.appendChild(div);
    });
}

/* Initial Load */
renderTasks();
