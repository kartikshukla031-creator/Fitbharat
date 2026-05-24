const ctx = document.getElementById("fitnessChart");

new Chart(ctx,{

  type:"line",

  data:{

    labels:[
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
      "Sun"
    ],

    datasets:[{

      label:"Calories Burned",

      data:[
        400,
        650,
        500,
        900,
        700,
        1100,
        850
      ],

      borderColor:"#22d3ee",

      backgroundColor:"rgba(34,211,238,0.2)",

      tension:0.4,

      fill:true

    }]

  },

  options:{

    responsive:true,

    plugins:{
      legend:{
        labels:{
          color:"white"
        }
      }
    },

    scales:{

      x:{
        ticks:{
          color:"white"
        }
      },

      y:{
        ticks:{
          color:"white"
        }
      }

    }

  }

});



const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

  card.addEventListener("mouseenter",()=>{

    card.style.transform = "translateY(-10px)";

    card.style.transition = "0.4s";

  });

  card.addEventListener("mouseleave",()=>{

    card.style.transform = "translateY(0px)";

  });

});