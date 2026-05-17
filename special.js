let mainColors = localStorage .getItem("color-option");

if(mainColors !== null){

    document.documentElement.style.setProperty('--main-color',mainColors) ;

document.querySelectorAll(".colors-list li").forEach(element=>{
    element.classList.remove("Active");

    if(element.dataset.color===mainColors)
    element.classList.add("Active")
    })
}
//start of randomize 
let backoption = true;

let backInterval;
let backgroundlocalitem = localStorage.getItem("background-option")
if(backgroundlocalitem !== null){

    if(backgroundlocalitem === 'true'){
        backoption = true;
        randomizeimgs()
    }else {
        backoption = false
    }
    document.querySelectorAll(".random-background span").forEach(element=>{
    element.classList.remove("Active");
    })
    if(backgroundlocalitem === 'true'){
        document.querySelector(".random-background .yes").classList.add("Active")
    }else{
        document.querySelector(".random-background .no").classList.add("Active")
    }
//End of Randomize
}
//start of spin the gear iqon
document.querySelector(".toggle-settings").onclick = function () {

    document.querySelector(".toggle-settings .fa-gear").classList.toggle("fa-spin");

    document.querySelector(".settings-box").classList.toggle("open");
}
//end of spin the gear iqon

//start of colors option
const colorsLi = document.querySelectorAll(".colors-list li");

colorsLi.forEach(li => {

    li.addEventListener("click", (e) => {
    document.documentElement.style.setProperty('--main-color', e.target.dataset.color);

    localStorage.setItem("color-option",e.target.dataset.color)

    e.target.parentElement.querySelectorAll(".Active").forEach(element=>{
    element.classList.remove("Active");
    })
    e.target.classList.add("Active")
    });

});
//end of colors option

//start the random of background image

const randombackel = document.querySelectorAll(".random-background span");

randombackel.forEach(span => {

    span.addEventListener("click", (e) => {
    e.target.parentElement.querySelectorAll(".Active").forEach(element=>{
    element.classList.remove("Active");
    })

    e.target.classList.add("Active")
    //randomize  options

    if(e.target.dataset.background === 'yes'){
    backoption = true;

    randomizeimgs()
    localStorage.setItem("background-option",true)

    }else{ 
        backoption = false;
        clearInterval(backInterval)
    localStorage.setItem("background-option",false)
}


    });

});

let landingPage = document.querySelector(".landing-page");
let imgsarray = ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg" ]

function randomizeimgs() {
if (backoption  === true) {
    backInterval = setInterval(() => {
    let randomly = Math.floor(Math.random() * imgsarray.length);

    landingPage.style.backgroundImage = 'url("images/' + imgsarray[randomly] + '")'
}, 4000);
}

}
//End the random background image

//Start animation on scrolling
let ourskills = document.querySelector(".skills");

window.onscroll = function() {

     // Skills Offset Top
    let skillsOffsetTop = ourskills.offsetTop;


    // Skills Outer Height
    let skillsOuterHeight = ourskills.offsetHeight;

    // Window Height
    let windowHeight = this.innerHeight;

    // Window ScrollTop
    let windowScrollTop = this.pageYOffset;

    if (windowScrollTop > (skillsOffsetTop - windowHeight + 100)) {
    let allSkills = document.querySelectorAll(".skill-box .skill-progress span");
    allSkills.forEach(skill => {
        skill.style.width = skill.dataset.progress;
    });
}
};

