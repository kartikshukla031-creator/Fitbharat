function showReminder(){

  Notification.requestPermission().then(permission=>{

    if(permission === "granted"){

      new Notification("FitBharat AI",{

        body:"Time to drink water and workout 💪"

      });

    }

  });

}



setInterval(()=>{

  console.log("Hydration Reminder");

},10000);