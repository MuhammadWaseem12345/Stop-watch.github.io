
let display=document.getElementById('display');
let startBtn=document.getElementById('startBtn');
let stopBtn=document.getElementById('stopBtn');
let resetBtn=document.getElementById('resetBtn');

let msec=0;
let secs=0;
let mins=0;

let timerId=null;

startBtn.addEventListener('click', function(){
   
    if(timerId != null){
        clearInterval(timerId)
        }

        timerId=setInterval(waseem,10);
       
});


stopBtn.addEventListener('click', function(){
   
    clearInterval(timerId)

    if( secs==10 &&  msec==0 ){
        alert("pakistan");
     }
       
});


resetBtn.addEventListener('click', function(){
       clearInterval(timerId);
    display.innerHTML=`00:00:00`;
    msec=secs=mins=0;
   
       
});

function waseem(){
     msec++;
     if(msec==100){
        msec=0;
        secs++;
        if(secs==60){
            secs=0;
            mins++;
        }

       
     }
   
    
    

     let msecSt=msec<10?`0${msec}`:msec;
     let secsSt=secs<10?`0${secs}`:secs;
     let minsSt=mins<10?`0${mins}`:mins;
     display.innerHTML=`${minsSt} : ${secsSt} : ${msecSt}`;
     
    

     
}







// let display=document.getElementById('display');
// let startBtn=document.getElementById('startBtn');
// let stopBtn=document.getElementById('stopBtn');
// let resetBtn=document.getElementById('resetBtn');

// let msec=0;
// let secs=0;
// let mins=0;

// let timerId=null;


// function start(){

//     if(timerId != null){
//         clearInterval(timerId)
//         }

//         timerId=setInterval(waseem,10);
        
    
// }

// function stop(){
//     clearInterval(timerId);
// }

// function reset(){
//     clearInterval(timerId);
//     display.innerHTML=`00:00:00`;
//     msec=secs=mins=0;
// }


// function waseem(){
//     msec++;
//     if(msec==100){
//        msec=0;
//        secs++;
//        if(secs==60){
//            secs=0;
//            mins++;
//        }

      
//     }

//     let msecSt=msec<10?`0${msec}`:msec;
//     let secsSt=msec<10?`0${secs}`:secs;
//     let minsSt=msec<10?`0${mins}`:mins;
//     display.innerHTML=`${minsSt} : ${secsSt} : ${msecSt}`;
    
   
// }
