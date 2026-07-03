const input=document.getElementById("addtask");
const btn=document.getElementById("add");
const list=document.getElementById("tasklist");
btn.addEventListener("click",()=>{
    console.log(input.value);
    if(input.value.trim()===""){
        return;
    }
    const li=document.createElement("li");
    const del=document.createElement("button");
    li.textContent=input.value;
    del.textContent="❌";
    li.appendChild(del);
    list.appendChild(li);
    input.value="";
    del.addEventListener("click",()=>{
         li.remove();
    });
});