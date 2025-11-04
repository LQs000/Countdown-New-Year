const SECOND = 1000;
const MINUTE = SECOND * 60 ;
const HOUR = MINUTE * 60 ;
const DAY = HOUR * 24 ;

function setELinnerText(id,text){
    const element = document.getElementById(id);
    element.innerText = text;
}

function countDown(){
    const now = new Date().getTime();
    const newYear = new Date('December 31,2025 23:59:59').getTime();
    const unixTimeLeft = newYear - now ;

    setELinnerText('days',Math.floor(unixTimeLeft / DAY))
    setELinnerText('hours',Math.floor(unixTimeLeft % DAY / HOUR));
    setELinnerText('minutes',Math.floor(unixTimeLeft % HOUR / MINUTE));
    setELinnerText('seconds',Math.floor(unixTimeLeft % MINUTE / SECOND));
}






function run(){
    countDown();
    setInterval(countDown, SECOND);
}

run();