function openFeatures(){

 const header = document.querySelector("header")
const today = document.querySelector("section.today")
const hero = document.querySelector(".hero")
const fullPage = document.querySelectorAll("section.fullPage")
const container = document.querySelectorAll(".container")
const allPagesBackBtn = document.querySelectorAll("section.fullPage #close")

container.forEach((elem)=>{
    elem.addEventListener("click",()=>{
        fullPage[elem.id].style.display = "flex"
        header.style.display = "none"
        today.style.display = "none"
        hero.style.display = "none"
    
    })
})


allPagesBackBtn.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        container.forEach((elem)=>{
            console.log( elem.id)
            fullPage[elem.id].style.display = "none"
        })
        header.style.display = "flex"
              today.style.display = "flex"
              hero.style.display = "flex"

    })
})

}

openFeatures()


function todoList(){
const form  = document.querySelector(".addTask form")
const taskInput = document.querySelector(".addTask form #task-inp")
const taskDetailsInput = document.querySelector(".addTask form textarea")
const tittle = document.querySelector(".allTask .task h3")
const taskCheckbox = document.querySelector(".addTask form #check")

var currentTask = []


if(localStorage.getItem("currentTask")){
    currentTask = JSON.parse(localStorage.getItem("currentTask"))
}else{
    console.error("list is empty")
}


function renderTask(){

const allTask = document.querySelector(".allTask")

var sum = ''


currentTask.forEach((elem)=>{
    sum += `<div class="task">
                        <h3>${elem.task} <span class = ${elem.imp}>imp</span> </h3>
                        <button>Mark As Completed</button>
                    </div>`
})

allTask.innerHTML = sum

       localStorage.setItem("currentTask",JSON.stringify(currentTask))

       
const markComptedBtn = document.querySelectorAll(".allTask .task button ")

markComptedBtn.forEach((btn,idx)=>{
   btn.addEventListener("click",()=>{
    currentTask.splice(idx,1)
    console.log(currentTask,idx)
    renderTask()
    
   })
})


}

renderTask()


form.addEventListener("submit",(e)=>{

   e.preventDefault()
   console.log("hello")
   currentTask.push({task:taskInput.value,details:taskDetailsInput.value,imp:taskCheckbox.checked})

      renderTask()



   taskInput.value = '',
   taskDetailsInput.value = ''
   taskCheckbox.checked = false

   

})

}

todoList()

   
