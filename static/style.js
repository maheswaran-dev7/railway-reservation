const clickLogin = document.querySelector(".login-btn");
const showLogin = document.querySelector(".form-login");
const closeLogin = document.querySelector("#close");
const blurShow = document.querySelector(".blur-bg-overlay");
const regLogin = document.querySelector(".anger");
const showReg = document.querySelector(".register-login");
const hideReg = document.querySelector(".close-reg");
const regPage = document.querySelector(".reg-page");
const openLogin = document.querySelector(".anger-login")
const menuShow = document.querySelector(".bars");
const menuclose = document.querySelector(".close");
const menu1 = document.getElementById("menu");
const links = document.querySelector(".navbar .links");
const closebtn = document.querySelector("#close1");
menu.addEventListener("click", () => {
  links.classList.toggle("active");
});
clickLogin.addEventListener("click", () =>{
    showLogin.style.display = "block";
});
closeLogin.addEventListener("click", () =>{
showLogin.style.display = "none";
})
clickLogin.addEventListener("click", () =>{
    blurShow.style.display = "block";
})
closeLogin.addEventListener("click", () =>{
    blurShow.style.display  = "none";
})
regLogin.addEventListener("click", () =>{
showReg.style.display = "block";
showLogin.style.display = "none";
})
hideReg.addEventListener("click", () =>{
    showReg.style.display = "none";
     blurShow.style.display  = "none";
})
regPage.addEventListener("click", () =>{
    showReg.style.display = "block";
    blurShow.style.display  = "block";
})
openLogin.addEventListener("click", () =>{
    showLogin.style.display = "block";
    showReg.style.display = "none";

})
menuShow.addEventListener("click", () =>{
    menuview.style.display = "block";
} )
menuclose.addEventListener("click", () =>{
    menuview.style.display = "none";
})

menu1.addEventListener("click", () => {
    links.style.display = "block";
})
closebtn.addEventListener("click", () =>{
    links.style.display = "none";
})

