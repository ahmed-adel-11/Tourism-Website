
let lispan = document.querySelectorAll(".header ul li a span");
let toggle = document.querySelector(".header .toggle ");
let nav = document.querySelector(".header ul");
let lists = document.querySelectorAll(".header ul li");
let hTwo = document.querySelector(".destination .container .right > h2")
let planets = document.querySelectorAll(".planets li");
let planetimg = document.querySelectorAll(".destination .container .left .planet img");
let planetpara = document.querySelectorAll(".destination .container .right > p ");
let hthrees = document.querySelectorAll(".destination .container .right .info .col h3")
let hthreesTwo = document.querySelectorAll(".destination .container .right .info .left h3");
let overlay = document.querySelector(".landing .container .overlay")
let btn =document.querySelector("button");

for (let i = 0  ; i < 4 ; i++) {
    lispan[i].append(`0${i}`)
} 


toggle.onclick = function (e) {
    e.stopPropagation();
    nav.classList.toggle("open")

    if(nav.classList.contains("open")) {
        overlay.style.display = 'block'; 
    }else {
        overlay.style.display = 'none';
    }

}

btn.onclick = function () {
    nav.classList.remove("open");
    overlay.style.display = 'none';
}

document.addEventListener("click" , (e) => {
    if(e.target !== toggle && e.target !== nav ) {
        if (nav.classList.contains("open")) {
            nav.classList.remove("open");
            overlay.style.display = 'none';
        }
    }
})


lists.forEach((li) => {
    
    li.addEventListener("click" , (e) => {
        handleaactive(lists);
        e.currentTarget.classList.add("active")
    })
})


planets.forEach((planet) => {
    planet.addEventListener("click" , (e) => {
        hTwo.innerHTML = e.target.innerHTML;
        handleaactive(planets);

        planetimg.forEach((img) => {
            img.src = e.currentTarget.dataset.planet
        })

        planetpara.forEach((para) => {
            para.classList.remove("active")
            if(para.classList.contains(`${e.target.textContent}`)) {
                
                para.innerHTML = document.querySelector(`p.${e.target.textContent}`).innerHTML;
                para.classList.add("active")
            }

            hthrees.forEach((h) => {
                h.classList.remove("active");
                if(h.classList.contains(`${e.target.textContent}`) ) {
                    h.classList.add("active")
                }
            })

            hthreesTwo.forEach((ht) => {
                ht.classList.remove("active")
                if(ht.classList.contains(`${e.target.textContent}`) ) {
                    ht.classList.add("active")
                }
            })
        })
        e.currentTarget.classList.add("active")
    })
})


let bullets = document.querySelectorAll(".crew .container .bullets span");
let crewInfo = document.querySelectorAll(".crew .container .crew-info");


bullets.forEach((bullet) => {
    bullet.addEventListener("click" , (e) => {
        handleaactive(bullets);
        e.target.classList.add("active")
        crewInfo.forEach((crew) => {
            crew.classList.remove("active")
            if(e.currentTarget.dataset.member === crew.dataset.member) {
                crew.classList.add("active")
            }
        })
    })
})


let spanscircle = document.querySelectorAll(".tech .container .circle span");
let texts = document.querySelectorAll(".tech .container .texts")
let techImgs = document.querySelectorAll(".tech .container .img");


spanscircle.forEach((span) => {
    span.addEventListener("click" , (e) => {
        handleaactive(spanscircle);
        e.target.classList.add("active")
        texts.forEach((text) => {
            text.classList.remove("active")
            dataset(e,text);
        })
        techImgs.forEach((img) => {
            img.classList.remove("active")
            dataset(e,img)
        })
    })
})
function handleaactive (parent) {
    parent.forEach((pa) => {
        pa.classList.remove("active");
    })
}

function dataset (e , ele) {
    if (e.target.dataset.name === ele.dataset.name || e.target.dataset.name === ele.dataset.name) {
        ele.classList.add("active");
    }
}

function scrollto (elements) {
    elements.forEach((ele) => {
        
        ele.addEventListener("click" , (e) => {
            e.preventDefault();
            document.querySelector(e.target.dataset.section).scrollIntoView({
                behavior:"smooth"
                
            })
        })
    })
}

scrollto(lists);