/* BURGER MENU */

const burger = document.getElementById("burger");
const nav = document.getElementById("navMenu");

burger.addEventListener("click", () => {

nav.classList.toggle("active");

});


/* DARK MODE */

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

});


/* BOOKING */

const form = document.getElementById("bookingForm");
const message = document.getElementById("confirmation");

form.addEventListener("submit", function(e){

e.preventDefault();

message.textContent = "Your appointment has been booked. We will contact you soon.";

form.reset();

});


/* SCROLL ANIMATION */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = 1;
entry.target.style.transform = "translateY(0)";

}

});

});

sections.forEach(section => {

section.style.opacity = 0;
section.style.transform = "translateY(40px)";
section.style.transition = "all 0.8s ease";

observer.observe(section);

});