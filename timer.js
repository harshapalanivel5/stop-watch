const startbtn = document.querySelector('.b1');
const stopbtn = document.querySelector('.b2');
const resetbtn = document.querySelector('.b3');

let hr=0;
let sec=0;
let min=0;
let starttimer;


startbtn.addEventListener('click',()=>{
    startbtn.classList.add('start-active')
    stopbtn.classList.remove('stop-active')

   starttimer = setInterval(()=>{
    sec++;
    if(sec==60){
        min++;
        sec=0;
    }
    if(min==60){
        hr++;
        min=0;
    }  
    udisplay();
},100);

});
stopbtn.addEventListener('click',()=>{
    clearInterval(starttimer);
    startbtn.classList.remove('start-active')
    stopbtn.classList.add('stop-active')

    
});
resetbtn.addEventListener('click',()=>{
        hr=0;
        sec=0;
        min=0;
        udisplay();
        startbtn.classList.remove('start-active')
        stopbtn.classList.remove('stop-active')

});
function udisplay(){

   let phr = hr<10?'0'+hr :hr;
   let pmin = min<10?'0'+min:min;
   let psec = sec<10?'0'+sec:sec;
    document.querySelector('.hr').innerText = phr;
    document.querySelector('.min').innerText = pmin;
    document.querySelector('.sec').innerText = psec;
}

