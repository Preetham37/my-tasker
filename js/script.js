let taskInput=document.getElementById("TaskInput");
let addButton=document.getElementById("addButton");
let taskContainer=document.getElementById("taskContainer")
let countOfList=0;
let tasksList=[];



addButton.addEventListener("click",function(){
    let taskInfo=taskInput.value;
    if(taskInfo!==""){
        addTask(taskInfo);
        renderUi();
        
    };
    taskInput.value = "";
    
});

taskContainer.addEventListener("click",function(event){
    if(event.target.className=="delete"){
        deleteTask(event.target.id);
    }
})

function addTask(taskInfo){
    countOfList=countOfList+1;
    tasksList.push({
        id:countOfList,
        name:taskInfo,
        completed:false
    });    
    
};

function renderUi(){
    taskContainer.innerHTML='';
    for(let i=0; i<tasksList.length;i++){
        let task=tasksList[i];
        let newTask=document.createElement("div")
        newTask.className="task";
        newTask.innerHTML=`
        <section class="newTaskSection">
                <input type="checkbox" id="${task.id}" class="checkbox">
                <label for="${task.id}">${task.id}.${task.name}</label>
            </section>
            <button class="delete" id="${task.id}" >delete</button>
        `;
        taskContainer.append(newTask);
    };
    

};



function deleteTask(id){
    tasksList=tasksList.filter(function(task){
        return task.id!==Number(id);
    });
    renderUi();
};