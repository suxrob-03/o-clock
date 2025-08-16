let text = document.getElementById("text");

Update();

setInterval(Update, 1000);

function Update() {
  let date = new Date();

  text.textContent = formatTime(date);

  function formatTime(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    hours = formatZeroes(hours);
    minutes = formatZeroes(minutes);
    seconds = formatZeroes(seconds);
    return `${hours} : ${minutes} : ${seconds} . ${hours >= 12 ? "pm" : "am"}`;
  }
  function formatZeroes(time) {
    time = time.toString();
    return time.length < 2 ? "0" + time : time;
  }
}
