let input=document.getElementById("input")
let greetButton=document.getElementById("greet")
greetButton.addEventListener("click",function(){
    let name = input.value
    greeter(name);
});

function greeter(x){
    console.log("Hello and Fuck You " + x);
};
