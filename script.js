const clock = document.querySelector("#clock");

setInterval(() => {
  const date = new Date(); //get the current date by javascript in-built method
  const time = date.toLocaleTimeString();

  console.log(time);

  clock.textContent = time;
}, 1000);

