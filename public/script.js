function clock() {
  const box = document.getElementById("container");
  box.classList.add("tapas");
  const clockBox = document.createElement("div");
  clockBox.classList.add("cool-clock");
  const clockTapas = document.createElement("div");
  clockTapas.classList.add("clock-tap");
  // data
  // console.log(clockDate.toLocaleTimeString());

  // appending
  clockBox.appendChild(clockTapas);
  box.appendChild(clockBox);

  function updateTime() {
    const clockDate = new Date();
    clockTapas.textContent = clockDate.toLocaleTimeString();
  }
  updateTime();
  setInterval(updateTime, 1000);
}
clock();
