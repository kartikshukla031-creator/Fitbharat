function animateValue(id, start, end, speed){

  let obj = document.getElementById(id);

  let current = start;

  let increment = end / speed;

  let timer = setInterval(() => {

    current += increment;

    obj.textContent = Math.floor(current);

    if(current >= end){

      obj.textContent = end;

      clearInterval(timer);

    }

  },20);

}

animateValue("calories",0,2450,100);

animateValue("workouts",0,18,80);

animateValue("steps",0,12000,120);



const cards = document.querySelectorAll(".feature-card");

cards.forEach(card => {

  card.addEventListener("mousemove",(e)=>{

    let x = e.offsetX;
    let y = e.offsetY;

    card.style.background =
    `radial-gradient(circle at ${x}px ${y}px,
    rgba(255,255,255,0.18),
    rgba(255,255,255,0.06))`;

  });

});



window.addEventListener("scroll",()=>{

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){

    navbar.style.background = "rgba(15,23,42,0.95)";

  }

  else{

    navbar.style.background = "rgba(255,255,255,0.08)";

  }

});