let taskInput=document.getElementById("TaskInput");
let addButton=document.getElementById("addButton");
let main=document.getElementById("main")
let searchButton=document.getElementById("searchButton")
let searchInput=document.getElementById("searchInput")
let sortCondition="all";
let sortedList=[];
let searchOutPut=[];
let countOfList=0;
let editingTaskObject=null;
let isEditing=false;
let tasksList=[];
getDataFromLOcal();
sortData();
searchTasks();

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
                refreshApp()
        }
            
        }

        else{
            let taskInfo=taskInput.value;
        if(taskInfo.trim()!==""){
            addTask(taskInfo);
            refreshApp()
        
        };
        taskInput.value = "";
        }
        
    }

    if(event.target.className=="deleteButton"){
        deleteTask(event.target.id);
    }
    if(event.target.className=="checkbox"){
        checkbox(event.target.id)
    }
    if(event.target.className=="editButton"){
        editTask(event.target.id);
    }
    if(event.target.className=="searchButton"){
        searchTasks();
    }
    if(event.target.className=="sort"){
        sortCondition=(event.target.id)
        sortData()
    }
    
})

searchInput.addEventListener("input",function(){
    searchTasks();;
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

function renderUi(List)
{
    taskContainer.innerHTML='';
    for(let i=0; i<List.length;i++)
        {
        let task=List[i];
        let newTask=document.createElement("div")
        newTask.className="task";
        newTask.innerHTML=`
        <section class="newTaskSection">
                <input type="checkbox" id="${task.id}" class="checkbox" ${task.completed?"checked":""}>
                <label for="${task.id}">${task.id}. ${task.name}</label>
            </section>
            <section class="actions">
            <button class="editButton" id="${task.id}">📝edit</button>
            <button class="deleteButton" id="${task.id}" >delete</button>
            </section>
            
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

    refreshApp()
};

function checkbox(checkboxid)
{
    let task=tasksList.find(function(task)
    {
        return Number(checkboxid)===task.id
    });
    task.completed=!task.completed
    refreshApp()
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
        refreshApp()
    }

    else
    {
        alert("enter valid name")
    }
    
    refreshApp()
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
function searchTasks(){
    
    let query=searchInput.value.toLowerCase();
    if (query.trim()==""){
        searchOutPut=sortedList
    }
    else{
        searchOutPut=sortedList.filter(function(task){
            return (task.name.toLowerCase().includes(query))
        })
    }
    renderUi(searchOutPut)
    
}

function sortData(){
    if(sortCondition==="true")
    {
        sortCondition="true"
        sortedList=tasksList.filter(function(task){
            return(task.completed)
        })
    }
    else if(sortCondition==="false")
    {
        sortCondition="false"
        sortedList=tasksList.filter(function(task){
            console.log(task.id)
            return(!task.completed)
        })
    }
    else{
        sortedList=tasksList
    }
    renderUi(sortedList)
}

function refreshApp()
{
    storeDataLocal();
    sortData();
    searchTasks();;
}