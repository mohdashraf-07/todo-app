
let taskForm = document.getElementById("taskForm");

let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let taskTemplate = document.getElementById("taskTemplate");



// slidebar buttons
let sidebarTasks = document.getElementById("sidebarTasks");
let sidebarCompleted = document.getElementById("sidebarCompleted");
let sidebarPending = document.getElementById("sidebarPending");


// filter buttons
let filterAll = document.getElementById("filterAll")
let filterPending = document.getElementById("filterPending")
let filterCompleted = document.getElementById("filterCompleted")




// total count 
let totalCount = document.getElementById("totalCount");
let completedCount = document.getElementById("completedCount");
let pendingCount = document.getElementById("pendingCount");



// Active Filter
let activeFilter = "all";



let todayDate = document.getElementById("todayDate");






let tasks = [];

let savedTasks = localStorage.getItem("tasks")

if (savedTasks) {
    tasks = JSON.parse(savedTasks)
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}




// todays date 
function showTodayDate() {

    let today = new Date();

    todayDate.textContent = today.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    })
}

showTodayDate();







function formatTaskDate(dateValue) {

    let taskDate = new Date(dateValue);
    let today = new Date();

    let yesterday = new Date();
    yesterday.setDate(today.getDate() -1);

    // compare calende dates
    function isSameDay(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() && 
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate();
    }

    if (isSameDay(taskDate, today)) {
        return "Today";
    }

    if (isSameDay(taskDate, yesterday)) {
        return "Yesterday";
    }

    return taskDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    })
}









function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(item) {

        let newTask = taskTemplate.content.cloneNode(true);

        let taskTitle = newTask.querySelector("h4");
        taskTitle.textContent = item.title;

        let taskDate = newTask.querySelector(".task-date");
        taskDate.textContent = formatTaskDate(item.createdAt);

        let taskStatus = newTask.querySelector("#pcspan");
        taskStatus.textContent = item.status;

        let taskCheckbox  = newTask.querySelector("#taskCheckbox");

        taskCheckbox.checked = item.status === "completed";

        if (item.status === "completed") {
            taskTitle.classList.add("line-through", "text-slate-400");

            taskStatus.className = "text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full"
        } else {

            taskStatus.className = "text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full";

        }

        // Checkbox Change Event
        taskCheckbox.addEventListener("change", function() {
            
            item.status = taskCheckbox.checked ? "completed" : "pending"

            saveTasks();

            renderTasks();

            applyTaskFilter();

            updateTaskCount();
        })
        


        let deletebtn = newTask.querySelector("#deletebtn");

        deletebtn.addEventListener("click", function() {

            tasks = tasks.filter(function(task) {
                return task.id !== item.id;
            })

            saveTasks();

            renderTasks();

            applyTaskFilter();

            updateTaskCount();
        })

        taskList.appendChild(newTask)

    })
}

renderTasks();
updateTaskCount()







taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {

        alert("please enter a tast")

        return
    }

    console.log(taskName)

    let newTaskData = {
        id : Date.now(),
        title : taskName,
        status : "pending",
        createdAt: new Date().toISOString()
    }

    tasks.push(newTaskData)

    saveTasks();
    console.log(tasks);

    renderTasks();

    taskInput.value = "";

    applyTaskFilter();

    updateTaskCount();



})






// filter Function
function applyTaskFilter() {

    let allTasks = taskList.querySelectorAll(".task-item");

    for (let task of allTasks) {

        let taskStatus = task.querySelector("#pcspan").textContent.trim().toLowerCase();

        // console.log("Task Status:", taskStatus);
        // console.log("Active Filter:", activeFilter);

        if (activeFilter === "all") {

            task.style.display = "";

        } else if (taskStatus === activeFilter) {
            
            task.style.display = "";

        } else {

            task.style.display = "none"

        }

    }
}



// slidebar btns 
sidebarTasks.addEventListener("click", function() {
    activeFilter = "all";
    applyTaskFilter();

    document.getElementById("tasks").scrollIntoView({
        behavior: "smooth"
    });
});

sidebarCompleted.addEventListener("click", function() {
    activeFilter = "completed";
    applyTaskFilter();

    document.getElementById("tasks").scrollIntoView({
        behavior: "smooth"
    });
});

sidebarPending.addEventListener("click", function() {
    activeFilter = "pending";
    applyTaskFilter();
    document.getElementById("tasks").scrollIntoView({
        behavior: "smooth"
    });
});





// filters btns
filterAll.addEventListener("click", function() {

    // console.log("Pending button clicked");

    activeFilter = "all";

    applyTaskFilter();

    // updateFilterButtons();
    
})



filterPending.addEventListener("click", function() {

    // console.log("Pending button clicked");

    activeFilter = "pending";

    applyTaskFilter();

    // updateFilterButtons();
})



filterCompleted.addEventListener("click", function() {
    
    activeFilter = "completed";

    applyTaskFilter();

    // updateFilterButtons();
})

// updateFilterButtons();




// task update
function updateTaskCount() {

    let allTasks = taskList.querySelectorAll(".task-item");

    let total = allTasks.length;
    let pending = 0;
    let completed = 0;

    for (let task of allTasks) {

        let status = task.querySelector("#pcspan").textContent.trim().toLowerCase();

        if (status === "pending") {
            pending++;
        } else if (status === "completed") {
            completed++;
        }
    }

    totalCount.textContent = total;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
}
















// function updateFilterButtons() {

//     console.log("Filter Button Color Function Working");

//     filterAll.className = "px-4 py-2 rounded-lg text-sm";
//     filterPending.className = "px-4 py-2 rounded-lg text-sm";
//     filterCompleted.className = "px-4 py-2 rounded-lg text-sm";
    
//     if (activeFilter === "all") {

//         filterAll.classList.add("bg-blue-600", "text-white");

//     } else {

//         filterAll.classList.add("bg-white", "text-slate-600");

//     }

//     if (activeFilter === "pending") {

//         filterPending.classList.add("bg-orange-500", "text-white");

//     } else {

//         filterPending.classList.add("bg-white", "text-slate-600");

//     }

//     if (activeFilter === "completed") {

//         filterCompleted.classList.add("bg-green-600", "text-white");

//     } else {

//         filterCompleted.classList.add("bg-white", "text-slate-600");

//     }
// }

// updateFilterButtons();






























    

    // let newTask = taskTemplate.content.cloneNode(true);

    // let taskTitle = newTask.querySelector("h4");

    // taskTitle.textContent = taskName;




    // // Checkbox
    // let taskCheckbox = newTask.querySelector("#taskCheckbox");
    // // console.log(taskCheckbox);
    
    // // Task status
    // let taskStatus = newTask.querySelector("#pcspan")


    // taskCheckbox.addEventListener("change", function() {

    //     if(taskCheckbox.checked) {

    //         taskTitle.classList.add("line-through", "text-slate-400");

    //         taskStatus.textContent = "Completed"

    //         taskStatus.className = "text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full"
    //     } else {

    //         taskTitle.classList.remove("line-through", "text-slate-400");

    //         taskStatus.textContent = "Pending"

    //         taskStatus.className = "text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full";
    //     }


    //     // Find the task from Array
    //     let taskData = tasks.find(function(item) {
    //         return item.id === newTaskData.id
    //     });
        
    //     // Update Array status
    //     if (taskData) {
    //         if (taskCheckbox.checked) {
    //             taskData.status = "completed"
    //         } else {
    //             taskData.status = "pending"
    //         }
    //     }
    //     console.log(tasks);
        
    //     saveTasks();

    //     applyTaskFilter();
    //     updateTaskCount();
    // })











    // // delete
    // let deletebtn = newTask.querySelector("#deletebtn");

    // deletebtn.addEventListener("click", function() {

    //     deletebtn.parentElement.remove()

    //     tasks = tasks.filter(function(item) {
    //         return item.id !== newTaskData.id
    //     });
    //     console.log(tasks,"..");
        

    //     applyTaskFilter();
    //     updateTaskCount();
    // })



    
    // // let newTask = document.createElement("div");
    
    // // newTask.textContent = taskName;
    
    // // taskList.appendChild(newTask)
    
    
    
    // taskList.appendChild(newTask)

    // taskInput.value = "";
    
    // applyTaskFilter();

    // updateTaskCount();