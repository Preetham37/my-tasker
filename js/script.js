let taskInputs=document.getElementById("TaskInput");
let inetbuttons=document.getElementById("addButton");
let mainJs=document.getElementById("main")
let countOfList=0;
let tasksList=[];
inetbuttons.addEventListener("click",function(){
    let taskInputsVal=taskInputs.value;
    if(taskInputsVal!=""){
        tasksList.push(taskInputsVal);
        countOfList=countOfList+1;
        let addTaskElement=document.createElement("div")
        addTaskElement.innerHTML=`
        <div class="divhtml">
                <section id="section${countOfList}" class="task">
                    <input type="checkbox"id="checkbox${countOfList}" class="checkbox" >
                    <label for="checkbox${countOfList}">${countOfList}.${taskInputsVal}</label>
                </section>
                    <button id="deleteButton" class="delete">delete</button>  
            </div>
        `
        mainJs.appendChild(addTaskElement)
        taskInputs.value=""
        console.log(tasksList)
    }
});
mainJs.addEventListener("click", function(event){
    if(event.target.className=="delete"){
        event.target.parentElement.remove()

    }
});
