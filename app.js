// Historical event countdown. Date is explicitly in India Standard Time.
const EVENT_DATE = new Date("2023-07-30T17:00:00+05:30").getTime();

function renderCountdown() {
    const distance = Math.max(0, EVENT_DATE - Date.now());
    const units = {
        days: Math.floor(distance / 86400000),
        hours: Math.floor(distance / 3600000) % 24,
        minutes: Math.floor(distance / 60000) % 60,
        seconds: Math.floor(distance / 1000) % 60,
    };
    for (const [id, value] of Object.entries(units)) {
        const element = document.getElementById(id);
        if (element) element.textContent = String(value).padStart(2, "0");
    }
    return distance > 0;
}

if (renderCountdown()) {
    const timer = setInterval(() => {
        if (!renderCountdown()) clearInterval(timer);
    }, 1000);
}

const first = {
    title: 'TEDx topic',
    description: 'TEDx description',
    about: "TEDx about"
}
const second = {
    title: "Lorem Ipsum Dolore",
    description: "Lorem Ipsum Dolore porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit...",
    about : "Lorem Ipsum Dolore porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, ipsum quia dolor sit amet, consectetur, adipisci velit, in dapibus or "
}

const data = [first, second];

var i = 0;

function leftClick(){
    if(i == 0){
        i = data.length - 1;
    }else{
        i--;
    }
    document.getElementById("title").textContent = data[i].title;
    document.getElementById("description").textContent = data[i].description;
} 

function rightClick(){
    if(i == data.length - 1){
        i = 0;
    }else{
        i++;
    }    
    document.getElementById("title").textContent = data[i].title;
    document.getElementById("description").textContent = data[i].description;
}