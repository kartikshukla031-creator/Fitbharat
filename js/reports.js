const lineCtx = document.getElementById("lineChart");

new Chart(lineCtx,{

  type:"line",

  data:{

    labels:[
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun"
    ],

    datasets:[{

      label:"Workout Performance",

      data:[
        20,
        40,
        35,
        60,
        75,
        90
      ],

      borderColor:"#fb923c",

      backgroundColor:"rgba(251,146,60,0.2)",

      fill:true,

      tension:0.4

    }]

  },

  options:{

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



const barCtx = document.getElementById("barChart");

new Chart(barCtx,{

  type:"bar",

  data:{

    labels:[
      "Calories",
      "Hydration",
      "Sleep",
      "Workout"
    ],

    datasets:[{

      label:"Health Analytics",

      data:[
        85,
        70,
        90,
        95
      ],

      backgroundColor:[
        "#fb923c",
        "#22d3ee",
        "#9333ea",
        "#22c55e"
      ]

    }]

  },

  options:{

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