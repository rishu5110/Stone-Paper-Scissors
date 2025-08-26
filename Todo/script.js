let tasks=[];

let taskInput= document.querySelector('#todoInput');

function addTask()
{

    if(!taskInput.value)
    {
        alert("Add Your task")
        return;
    }
   tasks.push(taskInput.value);
   renderTasks()

   console.log(tasks);
   taskInput.value="";
}
function renderTasks()
{
   let ul= document.querySelector("#todolist");

    ul.innerHTML="";

   for(let i=0;i<tasks.length;i++)
   {
    let x=`<li class="todo-item">
                    <span class="todo-text">${tasks[i]}</span>
                    <div class="todo-actions">
                        <button class="edit-btn" onclick="editTask(${i})">Edit</button>
                        <button class="delete-btn" onclick="deleteTask(${i})">Delete</button>
                    </div>
                </li>`
     ul.innerHTML+=x;
                

               
   }
}

function clearTasks()
{
    tasks=[];
    renderTasks();
}
function deleteTask(index)
{
    tasks.splice(index, 1);
    renderTasks();
}
function editTask(index)
{
    let newData=prompt("enter newd data");

    tasks[index]=newData;
    renderTasks();

}
