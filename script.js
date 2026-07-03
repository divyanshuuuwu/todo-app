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
        localStorage.setItem("todos", JSON.stringify(todos));

        })
        
        dltbtn.addEventListener("click", function (task) {
            let index = todos.indexOf(task)
            todos.splice(index, 1)
        localStorage.setItem("todos", JSON.stringify(todos));

            div1.remove();
        })
       
        
})

btn.addEventListener("click", function () {
    if (inp.value.trim() !== "") {
        let div1 = document.createElement("div");
        div1.textContent = (inp.value.trim());
        error.style.display = "none"

        let dltbtn = document.createElement("button");
        dltbtn.textContent = "❌"
        dltbtn.style.border = "none";
        dltbtn.style.backgroundColor = "transparent";
        dltbtn.style.cursor = "pointer";
        div1.classList.add("task");
        div1.appendChild(dltbtn)
        dltbtn.addEventListener("click", function () {
            div1.remove();
        })
        div1.addEventListener("click", function () {
            div1.classList.toggle("linethrough")
        })
        
        tasks.appendChild(div1);
        todos.push(inp.value);
        localStorage.setItem("todos", JSON.stringify(todos));



        
        inp.value = "";
    }

    else {
        error.style.display = "initial"
    }

})



