let todos = JSON.parse(localStorage.getItem("todos")) || [];



let inp = document.querySelector("input");
let btn = document.querySelector("button");
let tasks = document.querySelector(".tasks");
let error = document.querySelector(".error")

todos.forEach(function (task) {
    let div1 = document.createElement("div");
    div1.textContent = task;
    tasks.appendChild(div1);
        let dltbtn = document.createElement("button");
        dltbtn.textContent = "❌"
        dltbtn.style.border = "none";
        dltbtn.style.backgroundColor = "transparent";
        dltbtn.style.cursor = "pointer";
        div1.classList.add("task");
        div1.appendChild(dltbtn)
          div1.addEventListener("click", function () {
            
            div1.classList.toggle("linethrough")

        })
        
        
        dltbtn.addEventListener("click", function () {
            let index = todos.indexOf(task)
            todos.splice(index, 1)
            div1.remove();
        localStorage.setItem("todos", JSON.stringify(todos));
        })
       
        
       
        
})

btn.addEventListener("click", function () {
    if (inp.value.trim() !== "") {
        let div1 = document.createElement("div");
        div1.textContent = (inp.value.trim());
        error.style.display = "none"

        let taskText = inp.value.trim();
        div1.textContent = taskText;
        todos.push(taskText);
        inp.value = ""
        

        let dltbtn = document.createElement("button");
        dltbtn.textContent = "❌"
        dltbtn.style.border = "none";
        dltbtn.style.backgroundColor = "transparent";
        dltbtn.style.cursor = "pointer";
        div1.classList.add("task");
        div1.appendChild(dltbtn)
         dltbtn.addEventListener("click", function () {
            let index = todos.indexOf(taskText)
            todos.splice(index, 1)
            localStorage.setItem("todos", JSON.stringify(todos)); 
            div1.remove();
        })
       
        
        tasks.appendChild(div1);    
        localStorage.setItem("todos", JSON.stringify(todos));   
        
        
         div1.addEventListener("click", function () {
            div1.classList.toggle("linethrough")
        })
    }

    else {
        error.style.display = "initial"
    }

})



