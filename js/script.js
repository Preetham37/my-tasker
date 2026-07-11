let taskInput=document.getElementById("TaskInput");
let addButton=document.getElementById("addButton");
let main=document.getElementById("main")
let countOfList=0;
let editingTaskObject=null;
let isEditing=false;
let tasksList=[];
getDataFromLOcal();
renderUi();

main.addEventListener("click",function(event){
    if(event.target.className=="addButton"){
        if(isEditing){
            console.log(event.target.id)
            if(taskInput.value.trim()==="")
                {
                alert("input is invalid")
                }
            else{
                editCompleted();
                storeDataLocal();
                renderUi();
        }
            
        }

        else{
            let taskInfo=taskInput.value;
        if(taskInfo.trim()!==""){
            addTask(taskInfo);
            storeDataLocal();
            renderUi();
        
        };
        taskInput.value = "";
        }
        
    }

    if(event.target.className=="delete"){
        deleteTask(event.target.id);
    }
    if(event.target.className=="checkbox"){
        checkbox(event.target.id)
    }
    if(event.target.className=="newtaskname"){
        editTask(event.target.id);
    }
    
})

function addTask(taskInfo){
    if(tasksList.length===0)
        {
            countOfList=0;
        };

    countOfList=countOfList+1;
    tasksList.push
    (
        {
        id:countOfList,
        name:taskInfo,
        completed:false
        }
    );    
    
};

function renderUi()
{
    taskContainer.innerHTML='';
    for(let i=0; i<tasksList.length;i++)
        {
        let task=tasksList[i];
        let newTask=document.createElement("div")
        newTask.className="task";
        newTask.innerHTML=`
        <section class="newTaskSection">
                <input type="checkbox" id="${task.id}" class="checkbox" ${task.completed?"checked":""}>
                <label for="${task.id}">${task.id}.${task.name}</label>
            </section>
            <button class="newtaskname" id="${task.id}">📝edit</button>
            <button class="delete" id="${task.id}" >delete</button>
        `;
        taskContainer.append(newTask);
    };
    
};

function deleteTask(id)
{
    tasksList=tasksList.filter(function(task)
    {
        return task.id!==Number(id);
    });
    if(tasksList.length>0)
        {
            countOfList=tasksList[tasksList.length-1].id;
        }

    else if(tasksList.length===0)
        {
            countOfList=0;
        }

    storeDataLocal();
    renderUi();
};

function checkbox(checkboxid)
{
    let task=tasksList.find(function(task)
    {
        return Number(checkboxid)===task.id
    });
    task.completed=!task.completed
    storeDataLocal();
    renderUi();
};

function storeDataLocal()
{
    localStorage.setItem("localTasks",JSON.stringify(tasksList));
};
function getDataFromLOcal()
{
    let localStorages=localStorage.getItem("localTasks");
    if(localStorages!=null)
        {
        tasksList=JSON.parse(localStorages);
        
        if(tasksList.length>0){
            countOfList=tasksList[tasksList.length-1].id;
        }
        else if(tasksList.length===0){
            countOfList=0;
        }

    };

};

function newNameUsingPrompt(taskid)
{
    let task=tasksList.find(function(task){return task.id===Number(taskid)});
    let newName=prompt("enter the fucking new name");
    console.log(newName)
    if(newName===null)
    {
        alert("Edit cancelled.")
    }

    else if(newName.trim()!="")
    {
        task.name=newName;
        storeDataLocal();
        renderUi();
    }

    else
    {
        alert("enter valid name")
    }
    
    storeDataLocal();
    renderUi();
};

function editTask(id)
{
    editingTaskObject=tasksList.find(function(task){return task.id===Number(id)});
    
    console.log(editingTaskObject);
    isEditing=true;
    taskInput.value=editingTaskObject.name
    addButton.textContent="Update Task"
};
function editCompleted()
{
    
        editingTaskObject.name=taskInput.value
    editingTaskObject=null;
    isEditing=false;
        addButton.textContent="Add Task"
        taskInput.value=""
    
}