const addBtn = document.getElementById("addBtn");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");


// Add Button Click
addBtn.addEventListener("click", () => {

  const taskText = taskInput.value;

  // Empty Check
  if(taskText === ""){
    alert("Enter a task");
    return;
  }

  // Create LI
  const li = document.createElement("li");

  // Add Task Text
  li.innerHTML = `
    <span>${taskText}</span>

    <div>
      <button class="doneBtn">✔</button>

      <button class="deleteBtn">❌</button>
    </div>
  `;

  // Add to UL
  taskList.appendChild(li);

  // Clear Input
  taskInput.value = "";



  // Done Button
  const doneBtn = li.querySelector(".doneBtn");

  doneBtn.addEventListener("click", () => {

    li.style.textDecoration = "line-through";

  });



  // Delete Button
  const deleteBtn = li.querySelector(".deleteBtn");

  deleteBtn.addEventListener("click", () => {

    li.remove();

  });

});