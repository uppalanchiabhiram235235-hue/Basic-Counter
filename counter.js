const decrease=document.getElementById("Decrease");
const reset=document.getElementById("Reset");
const increase=document.getElementById("Increase");
let count=0;
decrease.onclick=function(){
    count--;
    document.getElementById("countLabel").textContent=count;
}
reset.onclick=function(){
    count=0;
    document.getElementById("countLabel").textContent=count;
}
increase.onclick=function(){
    count++;
    document.getElementById("countLabel").textContent=count;
}