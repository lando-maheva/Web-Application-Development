let tasks =[];

const addTask = ()=>{
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if(text){
        tasks.push({text: text, completed:false});
        updateTasksList();
    }

}

const updateTasksList = () =>{
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    tasks.forEach((task, index)=>{
        const listItem = document.createElement('li');

        listItem.innerHTML = `
        <div class="taskItem">
            <div class="task ${task.completed ? 'copleted':''}">
                <input type="ckeckbox" class="checkbox" ${task.completed ? "checked" : ""} />
                <p>${task.text}</p>
            </div>
            <div class="icons">
                <img scr="image/maheva.png" onclick="editTask(${index})" />
                <img scr="image/computer.svg" onclick="deleteTask(${index})" />
            </div>
        </div>    
        `;
        listItem.addEventListener('change',()=>toggleTaskComplete(index));
        taskList.appendChild(listItem);
    });
}

document.getElementById('newtask').addEventListener('click', function(e){
    e.preventDefault();

    addTask();
})