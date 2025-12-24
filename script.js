let allElem = document.querySelectorAll('.elem');
let allFullElem = document.querySelectorAll('.fullElem')
let allFullElemCloseBtn = document.querySelectorAll('.fullElem .close')
let form = document.querySelector('.todo-fullpage form');
let task = form.querySelector('input');
let taskDetails = form.querySelector('textarea');

// let api = fetch('https://api.quotable.io/random');


function openPage(){

allElem.forEach(function(e){
    e.addEventListener('click', function(){
        allFullElem[e.id].style.display = 'block';
    });
})

allFullElemCloseBtn.forEach(function(close){
    close.addEventListener('click', function(){
        allFullElem[close.id].style.display = 'none';
    });
});
}

function Todo_List(){
    let currentTask = []

if(localStorage.getItem('currentTask')){
    currentTask = JSON.parse(localStorage.getItem('currentTask'))
}
else(console.log('Task list is empty!.'))

function rederTask(){
    let alltask = document.querySelector('.alltask')
    let sum = ''

currentTask.forEach(function(e,idx){
    console.log(e)
    sum = sum + `<div class="task">
                    <h4>${e.task}</h4>
                    <button id=${idx} class='remove-task'>Mark as Completed</button>
                </div>`
})

alltask.innerHTML = sum;

localStorage.setItem('currentTask', JSON.stringify(currentTask));

let markcompletedbtn = document.querySelectorAll('.remove-task');
markcompletedbtn.forEach((btn)=>{
    btn.addEventListener('click', function(){
        currentTask.splice(btn.id,1);
        rederTask();
    })
})
}
    rederTask();

form.addEventListener('submit',function(e){
    e.preventDefault();
    currentTask.push({task:task.value, details:taskDetails.value})
    rederTask();

    task.value = ''
    taskDetails.value = ''
    
})}

function Daily_Task(){
    let dayplanData = JSON.parse(localStorage.getItem('dayplanData')) || {}
    let dayplanner = document.querySelector('.day-planner')
    let hours = Array.from({length:18}, function(ele,idx){
        return `${6+idx}:00 - ${7+idx}:00`
    });
    let wholeDay = ''
    hours.forEach((e,idx)=>{
        console.log(dayplanData[idx] || '');
    
    let saveData = dayplanData[idx] || ''
    wholeDay = wholeDay + `<div class="day-planner-timer">
                                <p>${e}</p>
                                <input id=${idx} type="text" placeholder="..." value = ${saveData}>
                            </div> `
    })
    dayplanner.innerHTML = wholeDay;
    let dayplans = document.querySelectorAll('.day-planner-timer input')
    dayplans.forEach((e)=>{
        e.addEventListener('input', function(dets){
            dayplanData[dets.target.id] = dets.target.value;
            localStorage.setItem('dayplanData', JSON.stringify(dayplanData))
        });
    })
}

function motivationQuotePage(){
    let quote = document.querySelector('.motivation2 h1');
    let author = document.querySelector('.motivation3 h2');
    async function fetchQuote(){
        let response = await fetch('https://api.quotable.io/random');
        let fetchdata = await response.json()

    quote.innerHTML = fetchdata.content
    author.innerHTML = fetchdata.author
} fetchQuote()
}
let motivationPage = document.querySelector('.Motiv');
motivationPage.addEventListener('click', motivationQuotePage);


function promodoroTracker() {
    let totalsec = 60 * 60;
    let timer = document.querySelector(".promo-timer h1");
    let startBtn = document.querySelector(".promo-timer .start-btn");
    let pauseBtn = document.querySelector(".promo-timer .pause-btn");
    let resetBtn = document.querySelector(".promo-timer .reset-btn");
    let sessionText = document.querySelector(".timetracker-fullpage .session");

    let timeInterval = null;
    let workSession = true;
    let endTime = null; // 🔹 NEW (core fix)

    const sound30 = new Audio("sounds/work-30.wav");
    let played30 = false;
    const soundWorkEnd = new Audio("sounds/work-end.wav");
    const soundBreakEnd = new Audio("sounds/break-end.wav");

    function updateTime() {
        let mints = Math.floor(totalsec / 60);
        let seconds = totalsec % 60;
        timer.innerHTML = `${String(mints).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    function startTimer() {
        if (timeInterval) return; // multiple start prevent
        endTime = Date.now() + totalsec * 1000; // 🔹 NEW
        updateTime();

        timeInterval = setInterval(() => {
            const diff = Math.ceil((endTime - Date.now()) / 1000);
            if (workSession && !played30 && diff <= 30 * 60) {
                sound30.play();
                played30 = true;
            }   
            if (diff > 0) {
                totalsec = diff;
            } else {
                clearInterval(timeInterval);
                timeInterval = null;
                if (workSession) {
                    soundWorkEnd.play()
                    totalsec = 15 * 60;
                    workSession = false;
                    sessionText.innerText = "Take a Break";
                    sessionText.style.backgroundColor = "var(--blue)";
                } else {
                    soundBreakEnd.play();
                    totalsec = 60 * 60;
                    workSession = true;
                    played30 = false;
                    sessionText.innerText = "Work Session";
                    sessionText.style.backgroundColor = "var(--green)";
                }
            }
            updateTime();
        }, 1000);
    }

    function pauseTimer() {
        if (!timeInterval) return;
        totalsec = Math.max(0, Math.round((endTime - Date.now()) / 1000));
        clearInterval(timeInterval);
        timeInterval = null;
    }

    function resetTimer() {
        clearInterval(timeInterval);
        timeInterval = null;

        workSession = true;
        totalsec = 60 * 60;
        sessionText.innerText = "Work Session";
        sessionText.style.backgroundColor = "var(--green)";
        updateTime();
    }

    updateTime();

    startBtn.addEventListener("click", startTimer);
    pauseBtn.addEventListener("click", pauseTimer);
    resetBtn.addEventListener("click", resetTimer);
}

function weatherfunction(){
let input = document.querySelector('#myInput');
let city = 'Kolkata';
let apiKey = `87cf32deedd9442793a70453250305`
let date_time = document.querySelector('.header1 h1');
let currentdate = document.querySelector('.header1 h2');
let header2_temp = document.querySelector('.header2 h2');
let header2_posi = document.querySelector('.header2 h4');
let precipitation = document.querySelector('.header2 .Precipitation ');
let wind = document.querySelector('.header2 .wind')
let humidity = document.querySelector('.header2 .humidity');
let newarea = document.querySelector('.header1 h4');
let data = null;

async function weatherApiCall(){
    let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
    data = await response.json();
    header2_temp.innerHTML = `${data.current.temp_c}°C`
    header2_posi.innerHTML = `${data.current.condition.text}`
    precipitation.innerHTML = `Heat: ${data.current.heatindex_c}%`;
    wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`;
    humidity.innerHTML = `Humidity: ${data.current.humidity}%`;
}
weatherApiCall()

function userGivenArea(){
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
        let userCity = input.value.trim();
        if (userCity === "") return;
        input.value = "";
        city = `${userCity}`
        newarea.innerHTML = city;
        weatherApiCall()
        }
    });
}
userGivenArea();


function currentDateTime(){
    const totalweeks = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const monthsName = ["January","February","March","April","May","June","July","August","September","October","November","December"];

    let date = new Date();
    let dayofweek = totalweeks[date.getDay()]
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let presentdate = date.getDate()
    let month = monthsName[date.getMonth()]
    let year = date.getFullYear()

    currentdate.innerHTML = `${presentdate} ${month}, ${year}`
    date_time.innerHTML = `${dayofweek}, ${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`
        
}
setInterval(() => {
    currentDateTime()
}, 1000);
}

function goalspage(){

// ✅ STEP 1: load from localStorage
let goalsArr = JSON.parse(localStorage.getItem("goals")) || [];

let addBtn = document.querySelector('#addgoal');
let addNewGoalBtn = document.querySelector('.addnewgoal');

addBtn.addEventListener('click', function () {
    addNewGoalBtn.style.display = 'block';
});

let addNewGoal = document.querySelector('.addnewgoal button');
let textareaSubject = document.querySelector('.addnewgoal .subject');
let textareadescription = document.querySelector('.addnewgoal .description');
let list = document.querySelector('.listofgoals');

// ✅ STEP 2: existing goals show on load
goalsArr.forEach(e => {
    createGoal(e.subject, e.description);
});

addNewGoal.addEventListener('click', function () {

    if (!textareaSubject.value.trim() || !textareadescription.value.trim()) return;

    let newGoal = {
        subject: textareaSubject.value,
        description: textareadescription.value
    };

    // save data
    goalsArr.push(newGoal);
    localStorage.setItem("goals", JSON.stringify(goalsArr));

    // create UI
    createGoal(newGoal.subject, newGoal.description);

    textareaSubject.value = '';
    textareadescription.value = '';
    addNewGoalBtn.style.display = 'none';
});

// ✅ reusable goal creator
function createGoal(subject, description) {

    let goal = document.createElement('div');
    goal.className = 'goal';

    let h2 = document.createElement('h2');
    h2.className = 'sub';
    h2.textContent = subject;

    let h3 = document.createElement('h3');
    h3.className = 'des';
    h3.textContent = description;

    let btn = document.createElement('button');
    btn.className = 'closed';
    btn.innerHTML = `<i class="ri-close-circle-line"></i>`;

    btn.addEventListener('click', () => {
        goal.remove();

        goalsArr = goalsArr.filter(
            g => g.subject !== subject || g.description !== description
        );
        localStorage.setItem("goals", JSON.stringify(goalsArr));
    });

    goal.append(btn, h2, h3);
    list.appendChild(goal);
}

let crossBtn = document.querySelector('.crossBtn');
if (crossBtn) {
    crossBtn.addEventListener('click', function () {
        textareaSubject.value = '';
        textareadescription.value = '';
        addNewGoalBtn.style.display = 'none'
    });
}

}

openPage();
Todo_List();   
Daily_Task();
promodoroTracker()
weatherfunction()
goalspage()

