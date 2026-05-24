let pushup = 0;

let squat = 0;



function increasePushup(){

  pushup++;

  document.getElementById("pushupCount").innerHTML = pushup;

  localStorage.setItem("pushup",pushup);

}



function increaseSquat(){

  squat++;

  document.getElementById("squatCount").innerHTML = squat;

  localStorage.setItem("squat",squat);

}



window.onload = ()=>{

  let savedPushup = localStorage.getItem("pushup");

  let savedSquat = localStorage.getItem("squat");

  if(savedPushup){

    pushup = savedPushup;

    document.getElementById("pushupCount").innerHTML = pushup;

  }

  if(savedSquat){

    squat = savedSquat;

    document.getElementById("squatCount").innerHTML = squat;

  }

};



let seconds = 0;

let minutes = 0;

let timer;



function startTimer(){

  clearInterval(timer);

  timer = setInterval(()=>{

    seconds++;

    if(seconds == 60){

      minutes++;

      seconds = 0;

    }

    let m = minutes < 10 ? "0"+minutes : minutes;

    let s = seconds < 10 ? "0"+seconds : seconds;

    document.getElementById("timer").innerHTML = `${m}:${s}`;

  },1000);

}