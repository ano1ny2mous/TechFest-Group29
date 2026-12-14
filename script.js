// COUNTDOWN
const eventDate = new Date("Dec 15, 2026 08:00:00").getTime();
setInterval(() => {
  const el = document.getElementById("countdown");
  if (!el) return;
  const diff = eventDate - new Date().getTime();
  if (diff < 0) { el.innerHTML = "<h3>Event Started!</h3>"; return; }
  document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  document.getElementById("mins").innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  document.getElementById("secs").innerText = Math.floor((diff % (1000 * 60)) / 1000);
}, 1000);

// TABS
function showDay(dayId, btn) {
  document.querySelectorAll('.day-table').forEach(d => d.style.display = 'none');
  document.getElementById(dayId).style.display = 'block';
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// FORM VALIDATION
const form = document.getElementById("regForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name"),
          email = document.getElementById("email"),
          phone = document.getElementById("phone"),
          school = document.getElementById("school"),
          county = document.getElementById("county"),
          day = document.getElementById("day"),
          msg = document.getElementById("msg");

    let valid = true;
    [name, email, phone, school, county, day].forEach(f => f.classList.remove("error"));

    if (name.value.trim().length < 3) { name.classList.add("error"); valid = false; }
    if (!email.value.includes("@") || !email.value.includes(".")) { email.classList.add("error"); valid = false; }
    if (phone.value.trim().length < 10) { phone.classList.add("error"); valid = false; }
    if (school.value.trim().length < 3) { school.classList.add("error"); valid = false; }
    if (county.value === "") { county.classList.add("error"); valid = false; }
    if (day.value === "") { day.classList.add("error"); valid = false; }

    if (!valid) {
      msg.className = "error";
      msg.style.display = "block";
      msg.innerText = "Please fill in all fields correctly.";
      return;
    }

    msg.className = "success";
    msg.style.display = "block";
    msg.innerText = "Thank you, " + name.value + " from " + school.value + " (" + county.value + " County)! You are registered for " + day.value + ".";
    this.reset();
  });
}
