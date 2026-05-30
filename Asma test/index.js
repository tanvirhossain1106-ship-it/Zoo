let boxEl = document.getElementById("boxEl");
let todayEl = document.getElementById("todayEl");
let count = 0;
document.getElementById("visitorEl").addEventListener("click",function(){
   count=count+1;
   boxEl.textContent=count;
 }
)
document.getElementById("saveEl").addEventListener("click", function(){
    let dashed = count + " - ";
    todayEl.textContent += dashed;
    count=0;
    boxEl.textContent=count;
})