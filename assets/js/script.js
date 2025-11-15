'use atrict';

const addEventOnElement = function(elemets,evetType,callback){
    for(let i = 0, len = elemets.length; i < len; i++){
        elemets[i].addEventListener(evetType,callback);
    }
}

//navbar toggle para Celulares

const navbar = document.querySelector("[data-navbar]");

const navbartoggleBtn = document.querySelector("[data-nav-toggle-btn]");

const overlay = document.querySelector("[data-overlay]");


//função para executar class active

const toggleNavbar = function(){
    navbar.classList.toggle("active");
    navbartoggleBtn.classList.toggle("active");
    overlay.classList.toggle("active");
    document.body.classList.toggle("nav-active");
}


//chamada da função botão

addEventOnElement([navbartoggleBtn, overlay], "click", toggleNavbar);


//efeito parallax na img
const parallaxElements = document.querySelector('[data-parallax]');

window.addEventListener("mousemove", event => {
    for(let i = 0, len = parallaxElements.length; i < len; i++){
        const movementX = (event.clientX / window.innerWidth) * Number(parallaxElements[i].dataset.parallaxSpeed);

         const movementY = (event.clientY / window.innerHeight) * Number(parallaxElements[i].dataset.parallaxSpeed);

         parallaxElements[i].animate({
            transform: `translate(${movementX}px, ${movementY}px)`
         }, {duration:500, fill:"forwards"})
    }
});