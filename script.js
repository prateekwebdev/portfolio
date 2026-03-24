// TYPING EFFECT

const words = [
"Web Developer",
"Graphic Designer",
"Video Editor"
]

let i = 0
let j = 0
let currentWord = ""
let isDeleting = false

function type(){

currentWord = words[i]

if(isDeleting){
j--
}else{
j++
}

document.getElementById("typing").textContent =
currentWord.substring(0,j)

if(!isDeleting && j === currentWord.length){
isDeleting = true
setTimeout(type,1000)
return
}

if(isDeleting && j === 0){
isDeleting = false
i++

if(i === words.length){
i = 0
}
}

setTimeout(type,100)
}

type()


// MOBILE MENU

const menu = document.querySelector(".menu-toggle")
const nav = document.querySelector(".nav-links")

menu.addEventListener("click", () => {

nav.classList.toggle("active")

})


// SCROLL ANIMATION

ScrollReveal().reveal('.hero',{delay:200,origin:'bottom',distance:'50px'})
ScrollReveal().reveal('.about',{delay:200,origin:'left',distance:'50px'})
ScrollReveal().reveal('.skills',{delay:200,origin:'right',distance:'50px'})
ScrollReveal().reveal('.projects',{delay:200,origin:'bottom',distance:'50px'})
ScrollReveal().reveal('.services',{delay:200,origin:'bottom',distance:'50px'})
ScrollReveal().reveal('.contact',{delay:200,origin:'bottom',distance:'50px'})


// PARTICLES

particlesJS("particles-js", {
particles: {
number: { value: 80 },
color: { value: "#00ffff" },
shape: { type: "circle" },
opacity: { value: 0.5 },
size: { value: 3 },
line_linked: {
enable: true,
distance: 150,
color: "#00ffff",
opacity: 0.4,
width: 1
},
move: { enable: true, speed: 3 }
},
interactivity: {
events: {
onhover: { enable: true, mode: "repulse" }
}
}
})
const cursor = document.querySelector(".cursor-glow")

document.addEventListener("mousemove", e => {

cursor.style.left = e.clientX + "px"
cursor.style.top = e.clientY + "px"

})