"use strict";
(function () {
    // Variable Initilization
    const counterDesc = document.getElementById("counterDesc");
    const taskDescription = document.getElementById("task-description");
    const btnClose = document.querySelector(".btn-close");
    const taskName = document.getElementById("taskName");
    const taskPriority = document.getElementById("taskPriority");
    const taskDueDate = document.getElementById("task-due-date");
    const addBtn = document.querySelector(".add-btn");
    const cancelBtn = document.querySelector(".cancel-btn");
    const dataRowTaskes = document.getElementById("dataRowTaskes");
    taskDescription?.addEventListener("input", counterDescupdate);
    const today = new Date().toISOString().split("T")[0];
    taskDueDate.min = today;
    const staticBackdrop = document.getElementById("staticBackdrop");
    const dataRowStart = document.getElementById("dataRowStart");
    const dataRowCompleted = document.getElementById("dataRowCompleted");
    const saveChangeBtn = document.querySelector(".save-change-btn");
    // counter Discription Word
    function counterDescupdate() {
        counterDesc.innerHTML = `${taskDescription.value.length} / ${taskDescription.getAttribute("maxlength")}`;
    }
    addBtn?.addEventListener("click", function (e) {
        e.preventDefault();
        addTask();
    });
    let taskList = [];
    const savedTasks = localStorage.getItem("ItemTask");
    if (savedTasks) {
        taskList = JSON.parse(savedTasks);
        displayTask(taskList, dataRowTaskes);
        if (taskList.length > 0) {
            document.querySelector(".content-no-task")?.classList.add("d-none");
        }
    }
    // Add Task
    function addTask() {
        const nameValid = validInput(taskName);
        const priorityValid = validInput(taskPriority);
        const dateValid = taskDueDate.value === "" || validInput(taskDueDate);
        if (!nameValid || !priorityValid || !dateValid) {
            return;
        }
        const task = {
            name: taskName.value,
            priority: taskPriority.value,
            date: taskDueDate.value,
            description: taskDescription.value,
            createdAt: new Date().toISOString(),
        };
        taskList.push(task);
        localStorage.setItem("ItemTask", JSON.stringify(taskList));
        displayTask(taskList, dataRowTaskes);
        if (taskList.length > 0) {
            document.querySelector(".content-no-task")?.classList.add("d-none");
        }
        clearForm();
        closeModal();
        Swal.fire({
            position: "center-center",
            icon: "success",
            title: "Added Task Successfully ✅",
            showConfirmButton: false,
            timer: 1000,
        });
        clearValidation();
    }
    // Clear Form
    function clearForm() {
        const listTask = [taskName, taskDescription, taskPriority, taskDueDate];
        for (const element of listTask) {
            element.value = "";
        }
        counterDescupdate();
    }
    btnClose?.addEventListener("click", function () {
        clearForm();
        closeModal();
        clearValidation();
    });
    cancelBtn?.addEventListener("click", function () {
        clearForm();
        closeModal();
        clearValidation();
    });
    // Close Modal
    function closeModal() {
        staticBackdrop?.classList.remove("show");
        staticBackdrop.style.display = "none";
        document.body.classList.remove("modal-open");
        document.body.style.removeProperty("overflow");
        document.body.style.removeProperty("padding-right");
        document.querySelector(".modal-backdrop")?.remove();
    }
    // Display Task
    function displayTask(listArray, dataRow) {
        listArray = listArray.filter((task) => task !== null && task !== undefined);
        let box = "";
        const isProgress = dataRow === dataRowStart;
        const isComplete = dataRow === dataRowCompleted;
        for (let i = 0; i < listArray.length; i++) {
            const date = listArray[i].date ? new Date(listArray[i].date) : null;
            const formattedDate = date
                ? date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                })
                : "";
            const timeAgo = getTimeAgo(listArray[i].createdAt);
            box += `
       <div class="col-12">
                  <div class="task-item bg-white mx-2 p-3 rounded-4 position-relative">
                    <!-- Top Bar -->
                    <div class="head-task d-flex justify-content-between align-items-center ">
                      <div class="counter-task d-flex align-items-center gap-2">
                        <div class="type-task"></div>
                        <p class="my-1">#00${i + 1}</p>
                      </div>
                      <div class="update-delete d-flex align-items-center gap-2">
                        <button class="btn btn-update rounded-3">
                          <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                        </button>
                        <button class="btn btn-danger btn-delete">
                          <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                        </button>
                      </div>
                    </div>
                    <!-- Title -->
                    <h3 id = 'titleTask' class="h6">${listArray[i].name}</h3>
                    <!-- Description -->
                    <p class="desc-task">${listArray[i].description}</p>
                    <!-- Tags Rows -->
                    <div class="tags d-flex align-items-center gap-2">
                      <!-- Priority Badge -->
                       <div class="level-task rounded-pill">
                        <div class="icon-level ${listArray[i].priority.toLowerCase() === "low"
                ? "bg-info"
                : listArray[i].priority.toLowerCase() === "high"
                    ? "bg-danger"
                    : "bg-warning"}"></div>
                        <span class = "${listArray[i].priority.toLowerCase() === "low"
                ? "text-info"
                : listArray[i].priority.toLowerCase() === "high"
                    ? "text-danger"
                    : "text-warning"}">${listArray[i].priority}</span>
                       </div>
                       <div class="over-ride d-flex align-items-center gap-1 rounded-pill">
                        <span><i class="fa-solid fa-triangle-exclamation"></i></span>
                        <p class="my-0">Overdue</p>
                       </div>
                    </div>
                    <!-- Meta Info -->
                   <div class="date-task my-3 d-flex align-items-center gap-3">
                      ${formattedDate
                ? `
                            <div class="day-task d-flex align-items-center gap-2">
                              <span><i class="fa-regular fa-calendar"></i></span>
                              <p class="my-0">${formattedDate}</p>
                            </div>
                          `
                : ""}

                      <div class="create-task d-flex align-items-center gap-2">
                        <span><i class="fa-regular fa-clock"></i></span>
                        <p class="my-0">${timeAgo}</p>
                      </div>
                    </div>
                    <!-- Action Buttons -->
                    <div class="btns-action d-flex align-items-center gap-3">
                      <button class=" btn btn-start ${isProgress ? "d-none" : ""}">
                        <span><i class="fa-solid fa-play pointer-events-none"></i></span>
                        Start
                      </button>
                      <button class=" btn btn-todo ${isProgress || isComplete ? "" : "d-none"}">
                        <span><i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i></i></span>
                        To Do
                      </button>
                      <button class=" btn btn-complete ${isComplete ? "d-none" : ""}">
                        <span><i class="fa-solid fa-check pointer-events-none"></i></span>
                        Complete
                      </button>
                    </div>
                  </div>
                </div>
      
      `;
        }
        dataRow.innerHTML = box;
        const section = dataRow.parentElement;
        const counter = section?.querySelector(".task-counter");
        if (counter) {
            counter.textContent = `${listArray.length} tasks`;
        }
    }
    // Get Time
    function getTimeAgo(createdAt) {
        const now = new Date();
        const created = new Date(createdAt);
        const diff = now.getTime() - created.getTime();
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const weeks = Math.floor(days / 7);
        const months = Math.floor(days / 30);
        const years = Math.floor(days / 365);
        if (seconds < 60) {
            return "Just now";
        }
        if (minutes < 60) {
            return `${minutes}m ago`;
        }
        if (hours < 24) {
            return `${hours}h ago`;
        }
        if (days < 7) {
            return `${days}d ago`;
        }
        if (weeks < 5) {
            return `${weeks}w ago`;
        }
        if (months < 12) {
            return `${months}mo ago`;
        }
        return `${years}y ago`;
    }
    // In Prograss Array
    let startTaskList = [];
    const savedTasksPrograss = localStorage.getItem("itemPrograss");
    if (savedTasksPrograss) {
        startTaskList = JSON.parse(savedTasksPrograss);
        displayTask(startTaskList, dataRowStart);
        if (startTaskList.length > 0) {
            document
                .querySelector(".to-progress-list .content-no-task")
                ?.classList.add("d-none");
        }
    }
    // In completed Array
    let completedTaskList = [];
    const savedTasksCompleted = localStorage.getItem("itemCompleted");
    if (savedTasksCompleted) {
        completedTaskList = JSON.parse(savedTasksCompleted);
        displayTask(completedTaskList, dataRowCompleted);
        if (completedTaskList.length > 0) {
            document
                .querySelector(".to-completed-list .content-no-task")
                ?.classList.add("d-none");
        }
    }
    dataRowTaskes?.addEventListener("click", function (e) {
        addTaskPrograss(e, taskList, "ItemTask", dataRowTaskes);
        handelDelete(e, dataRowTaskes, taskList, "ItemTask");
        addTaskCompleted(e, taskList, "ItemTask", dataRowTaskes);
        updateItemTask(e, dataRowTaskes, taskList);
    });
    dataRowStart.addEventListener("click", function (e) {
        const target = e.target;
        if (target.closest(".btn-todo")) {
            returnToDo(e, startTaskList, dataRowStart, "itemPrograss");
            return;
        }
        if (target.closest(".btn-complete")) {
            addTaskCompleted(e, startTaskList, "itemPrograss", dataRowStart);
            return;
        }
        handelDelete(e, dataRowStart, startTaskList, "itemPrograss");
        updateItemTask(e, dataRowStart, startTaskList);
    });
    dataRowCompleted.addEventListener("click", function (e) {
        const target = e.target;
        if (target.closest(".btn-todo")) {
            returnToDo(e, completedTaskList, dataRowCompleted, "itemCompleted");
            return;
        }
        if (target.closest(".btn-start")) {
            addTaskPrograss(e, completedTaskList, "itemCompleted", dataRowCompleted);
            return;
        }
        handelDelete(e, dataRowCompleted, completedTaskList, "itemCompleted");
        updateItemTask(e, dataRowCompleted, completedTaskList);
    });
    // handel Delete
    function handelDelete(e, dataRowTask, listArray, storageKey) {
        const target = e.target;
        const taskItem = target.closest(".task-item");
        const allTasks = Array.from(dataRowTask.querySelectorAll(".task-item"));
        const indexTask = allTasks.indexOf(taskItem);
        if (target.closest(".btn-delete")) {
            e.stopPropagation();
            listArray.splice(indexTask, 1);
            if (listArray.length === 0) {
                document.querySelector(".content-no-task")?.classList.remove("d-none");
            }
            localStorage.setItem(storageKey, JSON.stringify(listArray));
            displayTask(listArray, dataRowTask);
        }
        const section = dataRowTask.parentElement;
        const counter = section?.querySelector(".task-counter");
        const noTask = section?.querySelector(".content-no-task");
        if (counter) {
            counter.textContent = `${listArray.length} tasks`;
        }
        if (listArray.length === 0) {
            noTask?.classList.remove("d-none");
        }
        else {
            noTask?.classList.add("d-none");
        }
    }
    // Add Task In Prograss
    function addTaskPrograss(e, listData, storageKey, dataRowDisplay) {
        const target = e.target;
        const taskItem = target.closest(".task-item");
        const allTasks = Array.from(dataRowDisplay.querySelectorAll(".task-item"));
        const index = allTasks.indexOf(taskItem);
        if (target.closest(".btn-start")) {
            e.stopPropagation();
            const startedTask = listData.splice(index, 1)[0];
            startTaskList.push(startedTask);
            localStorage.setItem(storageKey, JSON.stringify(listData));
            localStorage.setItem("itemPrograss", JSON.stringify(startTaskList));
            displayTask(startTaskList, dataRowStart);
            displayTask(listData, dataRowDisplay);
            if (listData.length === 0) {
                const section = dataRowDisplay.parentElement;
                section?.querySelector(".content-no-task")?.classList.remove("d-none");
            }
            if (startTaskList.length > 0) {
                document
                    .querySelector(".to-progress-list .content-no-task")
                    ?.classList.add("d-none");
            }
            document.querySelector(".to-progress-list .task-counter").innerHTML =
                `${startTaskList.length} tasks`;
        }
    }
    // Add Task In Completed
    function addTaskCompleted(e, listArray, storageKey, dataRowDisplay) {
        const target = e.target;
        const taskItem = target.closest(".task-item");
        const allTasks = Array.from(dataRowDisplay.querySelectorAll(".task-item"));
        const index = allTasks.indexOf(taskItem);
        if (target.closest(".btn-complete")) {
            e.stopPropagation();
            const completedTask = listArray.splice(index, 1)[0];
            completedTaskList.push(completedTask);
            localStorage.setItem(storageKey, JSON.stringify(listArray));
            localStorage.setItem("itemCompleted", JSON.stringify(completedTaskList));
            displayTask(completedTaskList, dataRowCompleted);
            displayTask(listArray, dataRowDisplay);
            // document.getElementById("titleTask")?.classList.add("fa-underline");
            if (listArray.length === 0) {
                const section = dataRowDisplay.parentElement;
                section?.querySelector(".content-no-task")?.classList.remove("d-none");
            }
            if (completedTaskList.length > 0) {
                document
                    .querySelector(".to-completed-list .content-no-task")
                    ?.classList.add("d-none");
            }
            document.querySelector(".to-completed-list .task-counter").innerHTML =
                `${completedTaskList.length} tasks`;
        }
    }
    // Return To Do
    function returnToDo(e, listArray, dataRowReturn, storageKey) {
        const target = e.target;
        const taskItem = target.closest(".task-item");
        const allTasks = Array.from(dataRowReturn.querySelectorAll(".task-item"));
        const index = allTasks.indexOf(taskItem);
        if (target.closest(".btn-todo")) {
            e.stopPropagation();
            const startedTask = listArray.splice(index, 1)[0];
            taskList.push(startedTask);
            localStorage.setItem("ItemTask", JSON.stringify(taskList));
            localStorage.setItem(storageKey, JSON.stringify(listArray));
            displayTask(listArray, dataRowReturn);
            displayTask(taskList, dataRowTaskes);
            if (taskList.length > 0) {
                document
                    .querySelector(".to-do-list .content-no-task")
                    ?.classList.add("d-none");
            }
            if (listArray.length === 0) {
                const section = dataRowReturn.parentElement;
                section?.querySelector(".content-no-task")?.classList.remove("d-none");
            }
            document.querySelector(".to-do-list .task-counter").innerHTML =
                `${taskList.length} tasks`;
        }
    }
    let updateIndex = -1;
    let updateList = null;
    // PreUpdate Task
    function updateItemTask(e, dataRowDisplay, listArray) {
        const target = e.target;
        const taskItem = target.closest(".task-item");
        const allTasks = Array.from(dataRowDisplay.querySelectorAll(".task-item"));
        const index = allTasks.indexOf(taskItem);
        if (target.closest(".btn-update")) {
            updateIndex = index;
            updateList = listArray;
            staticBackdrop?.classList.add("show");
            staticBackdrop.style.display = "block";
            document.body.classList.add("modal-open");
            document.body.style.overflow = "hidden";
            // Add BackDrop
            if (!document.querySelector(".modal-backdrop")) {
                const backdrop = document.createElement("div");
                backdrop.classList.add("modal-backdrop", "fade", "show");
                document.body.appendChild(backdrop);
            }
            document.querySelector(".save-change-btn")?.classList.remove("d-none");
            document.querySelector(".add-btn")?.classList.add("d-none");
            taskName.value = listArray[index].name;
            taskPriority.value = listArray[index].priority;
            taskDueDate.value = listArray[index].date;
            taskDescription.value = listArray[index].description;
            counterDescupdate();
        }
    }
    // ChangeValue Task 
    saveChangeBtn?.addEventListener("click", function (e) {
        afterUpdateTask(e);
    });
    // After update
    function afterUpdateTask(e) {
        closeModal();
        if (!updateList || updateIndex === -1)
            return;
        updateList[updateIndex].name = taskName.value;
        updateList[updateIndex].priority = taskPriority.value;
        updateList[updateIndex].date = taskDueDate.value;
        updateList[updateIndex].description = taskDescription.value;
        localStorage.setItem("ItemTask", JSON.stringify(taskList));
        localStorage.setItem("itemPrograss", JSON.stringify(startTaskList));
        localStorage.setItem("itemCompleted", JSON.stringify(completedTaskList));
        displayTask(taskList, dataRowTaskes);
        displayTask(startTaskList, dataRowStart);
        displayTask(completedTaskList, dataRowCompleted);
        document.querySelector(".save-change-btn")?.classList.add("d-none");
        document.querySelector(".add-btn")?.classList.remove("d-none");
        Swal.fire({
            title: "Updated!",
            text: "Task has been updated successfully",
            icon: "success",
            draggable: true,
        });
        clearForm();
        updateIndex = -1;
    }
    // Pattern Regex
    const rgxObj = {
        taskName: /^[a-zA-Z\s]{3,}$/,
        taskPriority: /^(Low|Medium|High)$/i,
        taskDueDate: /^\d{4}-\d{2}-\d{2}$/,
    };
    // Validation
    function validInput(input) {
        const regex = rgxObj[input.id];
        if (!regex)
            return true;
        const isValid = regex.test(input.value);
        input.classList.toggle("is-valid", isValid);
        input.classList.toggle("is-invalid", !isValid);
        const errorMessage = input.nextElementSibling;
        errorMessage?.classList.toggle("d-block", !isValid);
        errorMessage?.classList.toggle("d-none", isValid);
        return isValid;
    }
    taskName.addEventListener("input", () => {
        validInput(taskName);
    });
    taskPriority.addEventListener("change", () => {
        validInput(taskPriority);
    });
    taskDueDate.addEventListener("change", () => {
        validInput(taskDueDate);
    });
    function clearValidation() {
        const listTask = [taskName, taskPriority, taskDueDate];
        for (const element of listTask) {
            element.classList.remove("is-valid", "is-invalid");
            const errorMessage = element.nextElementSibling;
            errorMessage?.classList.remove("d-block");
            errorMessage?.classList.add("d-none");
        }
    }
})();
