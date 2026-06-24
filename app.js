const birthDate =
document.getElementById("birthDate");

const calculateBtn =
document.getElementById("calculateBtn");

const result =
document.getElementById("result");

const details =
document.getElementById("details");

const yearsEl =
document.getElementById("years");

const monthsEl =
document.getElementById("months");

const daysEl =
document.getElementById("days");

const totalDaysEl =
document.getElementById("totalDays");

const totalHoursEl =
document.getElementById("totalHours");

const totalMinutesEl =
document.getElementById("totalMinutes");

calculateBtn.addEventListener(
"click",
calculateAge
);

function calculateAge(){

const birthValue =
birthDate.value;

if(!birthValue){

alert("يرجى اختيار تاريخ الميلاد");

return;

}

const birth =
new Date(birthValue);

const today =
new Date();

if(birth > today){

alert("تاريخ الميلاد غير صحيح");

return;

}

let years =
today.getFullYear() -
birth.getFullYear();

let months =
today.getMonth() -
birth.getMonth();

let days =
today.getDate() -
birth.getDate();

if(days < 0){

months--;

const previousMonth =
new Date(
today.getFullYear(),
today.getMonth(),
0
);

days += previousMonth.getDate();

}

if(months < 0){

years--;

months += 12;

}

yearsEl.textContent =
years;

monthsEl.textContent =
months;

daysEl.textContent =
days;

const diff =
today - birth;

const totalDays =
Math.floor(
diff /
(1000 * 60 * 60 * 24)
);

const totalHours =
Math.floor(
diff /
(1000 * 60 * 60)
);

const totalMinutes =
Math.floor(
diff /
(1000 * 60)
);

totalDaysEl.textContent =
totalDays.toLocaleString();

totalHoursEl.textContent =
totalHours.toLocaleString();

totalMinutesEl.textContent =
totalMinutes.toLocaleString();

result.classList.remove("hidden");

details.classList.remove("hidden");

}

