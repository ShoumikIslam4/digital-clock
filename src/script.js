const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const amPm = document.getElementById("amPm");
const date = document.getElementById("date");
const toggleFormat = document.getElementById("toggleFormat");
const toggleTheme = document.getElementById("toggleTheme");

let is24 = false;
let isDark = true;

toggleFormat.addEventListener("click", () => {
  is24 = !is24;
});

toggleTheme.addEventListener('click',()=>{
  isDark = !isDark;
  applyTheme();
});

const applyTheme = ()=>{
  const body = document.body;
  const main = document.querySelector('main');

  if(isDark){
    body.className = 'min-h-screen flex justify-center items-center bg-red-800 transition-all';
    main.className = 'w-90 min-h-90 max-h-96 bg-slate-800 shadow-xl shadow-gray-900 text-center rounded-md transition-all';
  }else{
    body.className = 'min-h-screen flex justify-center items-center bg-slate-200 transition-all';
    main.className = 'w-90 min-h-90 max-h-96 bg-red shadow-xl shadow-gray-400 text-center rounded-md transition-all';
  };
};

const clock = () => {
  let now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  // AM PM

  let period = 'AM';

  if(!is24){
    period = (h>=12) ? 'AM' : 'PM';

    if(h == 0){
      h = 12;
    }else if(h>12){
      h-=12;
    }
    amPm.style.display = 'block';
  }else{
    amPm.style.display = 'none';
  }


  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  hours.innerHTML = h + ":";
  minutes.innerHTML = m + ":";
  seconds.innerHTML = s;
  amPm.innerHTML = period;

  const dateUpdate = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  date.innerHTML = now.toLocaleDateString("en-us", dateUpdate);
};

setInterval(clock, 1000);
