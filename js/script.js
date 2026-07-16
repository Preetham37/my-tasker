let addInput=document.getElementById("TaskInput");
let addButton=document.getElementById("addButton");
let main=document.getElementById("main");
let queryIndex=document.getElementById("searchInput");
let searchButton=document.getElementById("searchButton");

let taskList=[];
let isEditing=false;
let editingTask=null;
let sortState="all";
let count=0;


getFromLocal();

let queryList=taskList;

main.addEventListener("click",function(event){
    if(event.target.id==="addButton"){
        if(isEditing){
            editButton();
        }
        else{addTask();}
    }
    else if(event.target.className==="deleteButton"){
        deleteTask(event.target.id);
    }
    else if(event.target.className==="editButton"){
        editTask(event.target.id);
    }
    else if(event.target.className==="checkbox"){
        checkBox(event.target.id);
    }
    else if(event.target.className==="sort"){
        sortState=event.target.id;
        sortingList();
    }
    else if(event.target.className==="searchButton"){
        searchingTask(queryIndex.value);
    }
})
queryIndex.addEventListener("input",function(event){
    if(event.target.className==="searchInput"){
        searchingTask(queryIndex.value);
    }
})

function print(element){
    console.log(element)
}


function appRefresh(){
    saveLocal();
    renderUi(queryList);
}


function saveLocal(){
    localStorage.setItem("localTasks", JSON.stringify(taskList))
}


function getFromLocal(){
    taskLocal=JSON.parse(localStorage.getItem("localTasks"))
    if (taskLocal!==null){
        if(taskLocal.length!==0)
        {
            taskList=taskLocal;
        }
        
    renderUi(taskList);
    }
}


function addTask(){
    
    if(addInput.value.trim()!==""){
        taskList.push(
            {
                id:++count,
                name:addInput.value,
                completed:false
            }
        )
        addInput.value="";
        appRefresh();
    }
}



function renderUi(List){
    let taskContainer= document.getElementById("taskContainer");
    taskContainer.innerHTML="";
    
    for(i=0;i<List.length;i++)
    {
        let taskCard=document.createElement("div");
        taskCard.className="task"
        
        taskCard.innerHTML=`
                <section>
                    <input type="checkbox" id="${List[i].id}" class="checkbox" ${List[i].completed===true? "checked":""} >
                    <label for="${List[i].id}">${List[i].id} .${List[i].name}</label>
                </section>
                <section class="actions">
                    <button id="${List[i].id}" class="editButton">Edit</button>
                    <button id="${List[i].id}" class="deleteButton">Delete</button>
                </section>
        `
        taskContainer.append(taskCard)
    }
}



function deleteTask(id){
    taskList=taskList.filter(task=>task.id!==Number(id))
    saveLocal();
    renderUi(taskList);
}
function checkBox(id){
    let checkedItem=taskList.find(task=>task.id===Number(id))
    checkedItem.completed=!checkedItem.completed;
    appRefresh();
}
function editTask(id){
    editingTask=taskList.find(task=>task.id===Number(id));
    addInput.value=editingTask.name;
    isEditing=true;
}
function editButton(){
    isEditing=false;
    editingTask.name=addInput.value;
    addInput.value=""
    appRefresh();
}



function sortingList(){
    if (sortState==="true")
        {
            queryList=taskList.filter(task=>task.completed===true)
        }
    else if(sortState==="false")
        {
            queryList=taskList.filter(task=>task.completed!==true)
        }
    else
        {
            queryList=taskList;
        }
    
    renderUi(queryList)
}


function searchingTask(query){
    renderUi(queryList.filter(task=>task.name.toLowerCase().includes(query.toLowerCase())))
}