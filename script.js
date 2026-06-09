function openFeatures(){

 const header = document.querySelector("header")
const today = document.querySelector("section.today")
const hero = document.querySelector(".hero")
const fullPage = document.querySelectorAll("section.fullPage")
const container = document.querySelectorAll(".container")
const allPagesBackBtn = document.querySelectorAll("section.fullPage .close")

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
  console.log(elem)
    sum += `<div class="task">
                               <details close >
                                <summary><h3>${elem.task} <span class = ${elem.imp}>imp</span> </h3></summary>
                                <p>${elem.details}</p>
                               </details>
                               <button>Mark As Completed</button>
                    </div> `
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

function dailyPlaner(){

let dailyPlaneData  =  JSON.parse(localStorage.getItem("dailyPlaneData")) || {}
const dailyPlanes =document.querySelector(".daily-planer-container")
const hours = Array.from({length:24},(_,idx)=> `${idx}:00 - ${idx+1}:00`)

let planes = ''

hours.forEach((hour,idx)=>{
planes +=  `<div class="daily-plane">
                    <p>${hour}</p>
                    <input  id = ${idx} type="text" placeholder = "..." value = "${dailyPlaneData[idx] || " "}">
                </div>  
`
})

dailyPlanes.innerHTML = planes

const dailyPlaneInput = document.querySelectorAll(".daily-planer-container .daily-plane input")

dailyPlaneInput.forEach((input)=>{
    input.addEventListener("input",()=>{
        dailyPlaneData[input.id] = input.value
    localStorage.setItem("dailyPlaneData",JSON.stringify(dailyPlaneData))

    })
})

}

dailyPlaner()

function motivationalQuote(){

    
const quote = document.querySelector(".motivaton-container .quote h2")
const author = document.querySelector(".motivaton-container .quote h4")


async function fetchQuote() {
   
        const response = await fetch(
            "https://api.freeapi.app/api/v1/public/quotes/quote/random"
        );

        const responseJson = await response.json()
        quote.textContent = responseJson.data.content
        author.textContent = responseJson.data.author
       
    }




fetchQuote()
}

motivationalQuote()

function pomodoroTimer(){
   let totalSeconds = 24*60*60
let myTimerInterval = null 
const timer = document.querySelector(".pomo-container h2")
const startTimeBtn = document.querySelector(".pomo-container .pomo-btns button.start")
const pauseTimeBtn = document.querySelector(".pomo-container .pomo-btns button.pause")
const resetTimeBtn = document.querySelector(".pomo-container .pomo-btns button.reset")




function updateTime(){
    const hours = Math.floor(totalSeconds/3600)
    const minutes = Math.floor((totalSeconds%3600)/60)
    const seconds = totalSeconds%60

    timer.innerHTML = `${String(hours).padStart(2,0)}:${String(minutes).padStart(2,0)}:${String(seconds).padStart(2,0)}`
}

function startTimer(){
 clearInterval(myTimerInterval)
  myTimerInterval =  setInterval(() => {
    if(totalSeconds>0){
         totalSeconds--
        updateTime()
    }
    else{
        
        clearInterval(myTimerInterval)
    }   
   },100);

}

function pauseTimer(){
    clearInterval(myTimerInterval)
}

function resetTimer(){
    clearInterval(myTimerInterval)
    totalSeconds =24*60*60

    updateTime()
}

startTimeBtn.addEventListener("click",startTimer)
pauseTimeBtn.addEventListener("click",pauseTimer)
resetTimeBtn.addEventListener("click",resetTimer)

}

pomodoroTimer()


function dailyGoals(){

const goalTittle = document.querySelector(".addGoal form input")
const goalDetails = document.querySelector(".addGoal form textarea")
const addGoalForm = document.querySelector(".addGoal form")
// const goalCompletedBtn = document.querySelectorAll(".Goal-Comp-Btn")
let currentGoals =JSON.parse(localStorage.getItem("currentGoals")) || [] 

// console.log(goalCompletedBtn)/
function renderGoals(){

const allGoals = document.querySelector(".allGoals")

let goalSum = ''
 currentGoals.forEach((goal)=>{
      goalSum+=  ` <div class="goal">
                        <h1>${goal.tittle}</h1>
                        <p>${goal.deatils}</p>
                        <button class = "Goal-Comp-Btn">Goal Completed</button>
                    </div>

`
 })
// console.log(goalCompletedBtn)

localStorage.setItem("currentGoals",JSON.stringify(currentGoals))

allGoals.innerHTML = goalSum

const goalCompletedBtn = document.querySelectorAll(".Goal-Comp-Btn")

console.log(goalCompletedBtn)
goalCompletedBtn.forEach((btn,idx)=>{

    btn.addEventListener("click",()=>{
        currentGoals.splice(idx,1)
        renderGoals()
    })
})


}

renderGoals()

addGoalForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    currentGoals.push({tittle:goalTittle.value ||"",deatils:goalDetails.value||""})
    renderGoals()

    goalTittle.value = ""
   goalDetails.value = ""

   
})


}

dailyGoals()


