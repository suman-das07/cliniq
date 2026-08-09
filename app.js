function clock() {
  const now = new Date();

  const rawHours = now.getHours();
  let hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  // const seconds = String(now.getSeconds()).padStart(2, "0");
  let ampm = document.querySelector("#ampm");
  ampm = hours >= 12 ? `${ampm.textContent = "PM"}` : `${ampm.textContent = "AM"}`;

  hours = hours % 12;
  hours = hours ? hours : 12;

  const timeFormat = `${hours}:${minutes}`;

  document.querySelector(".time-display h1").textContent = `${timeFormat}`;

  greet(rawHours);
}
clock();

function day() {
  const now = new Date();

  const fullFormat = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  let day = document.querySelector(".day h2");

  day.textContent = `${fullFormat}`;

}
day();

function greet(hours) {
  let userGreet = document.querySelector(".user-greet h2");

  userGreet.textContent = hours >= 17 ? "Good Evening" : hours >=12 ? "Good Afternoon" : hours >=5 ? "Good Morning" : "It's Midnight";
}
setInterval(clock, 1000);
