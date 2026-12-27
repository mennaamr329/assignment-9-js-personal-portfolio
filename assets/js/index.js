
const navLinks=document.querySelectorAll(".nav-links a");
const sections=document.querySelectorAll("section[id]");
function setActiveLink(){
    let currentSection="";
    sections.forEach((section) => {
        const sectionTop=section.offsetTop-100;
        const sectionBottom=sectionTop+section.offsetHeight;
        if(window.scrollY>=sectionTop &&window.scrollY<sectionBottom){
            currentSection=section.getAttribute("id")
        }
    });
    navLinks.forEach((link)=>{
        link.classList.remove("active");
        if(link.getAttribute("href").substring(1)===currentSection){
          link.classList.add("active")  
        }
    });

}
window.addEventListener("scroll",setActiveLink);
setActiveLink();

// Dark mode/light mode
const mode=document.getElementById("theme-toggle-button");
const theme=mode.addEventListener("click",function(){
    let isDark=document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme",isDark?"dark":"light");
});

// Settings
const open=document.getElementById("settings-toggle");
const close=document.getElementById("close-settings");
const sideBar=document.getElementById("settings-sidebar");

open.addEventListener("click",function(){
    sideBar.classList.remove("translate-x-full");
    sideBar.setAttribute("aria-hidden","false");
    open.setAttribute("aria-expanded","true");
});
close.addEventListener("click",function(){
    sideBar.classList.add("translate-x-full");
    sideBar.setAttribute("aria-hidden","true");
    open.setAttribute("aria-expanded","false");
});

// fonts
let fontBtns=document.querySelectorAll(".font-option ");
for(let i=0;i<fontBtns.length;i++){
        fontBtns[i].addEventListener("click",function(){
          let font=fontBtns[i].getAttribute("data-font");
          document.body.classList.remove("font-alexandria","font-tajawal","font-cairo")
          document.body.classList.add("font-"+font);
          localStorage.setItem("selectedFont",font);
for(let j=0;j<fontBtns.length;j++){
    fontBtns[j].classList.toggle("active",j===i);
    fontBtns[j].classList.toggle("aria-checked",String(j===i));
}
});    

}
// btn-color 
let colorBtns=document.querySelectorAll(".btn-color ");
for(let i=0;i<colorBtns.length;i++){

    let btnColor=colorBtns[i].getAttribute("data-color").split(",");
    let first=btnColor[0];
    let second=btnColor[1] || first;
    let third=btnColor[2] || second;
    colorBtns[i].style.background="linear-gradient(135deg,"+first+" , "+second+" , "+third+")";
    colorBtns[i].addEventListener("click",function(){
         document.documentElement.style.setProperty("--color-primary",first);
         document.documentElement.style.setProperty("--color-secondary",second);
         document.documentElement.style.setProperty("--color-accent",third);
         localStorage.setItem("selectedTheme",btnColor)
    });
    
}
// carousel

const carousel = document.getElementById("testimonials-carousel");
const cards=document.querySelectorAll(".testimonial-card");
const dots=document.querySelectorAll(".carousel-indicator");
let first=0;
function showCard(index){
 first=(index+cards.length)%cards.length;
 for(let i=0;i<cards.length;i++){
    cards[i].classList.toggle("hidden",i<first||i>first+2)
 }
 for(let i=0;i<dots.length;i++){
    dots[i].classList.toggle("bg-accent",i=== first)
    dots[i].classList.toggle("bg-slate-400",i !==first)
    dots[i].classList.toggle("dark:bg-slate-600",i !==first)
 }
}
for(let i=0;i<dots.length;i++){
    dots[i].addEventListener("click",function(){
        showCard(i);
    });
}

showCard(0);


// portfolio
const portfolioFilter=document.querySelectorAll(".portfolio-filter");
const items=document.querySelectorAll(".portfolio-item");
let ariaPressedTrue=["active","bg-linear-to-r","from-primary","to-secondary","text-white"];
let ariaPressedFalse=["bg-white","dark:bg-slate-800","text-slate-600","dark:text-slate-300"];
for(let i=0;i<portfolioFilter.length;i++){
    portfolioFilter[i].addEventListener("click",function(){
     let oldPortfolio=document.querySelector(".portfolio-filter.active");
     oldPortfolio.classList.remove(...ariaPressedTrue);
     oldPortfolio.classList.add(...ariaPressedFalse);
    portfolioFilter[i].classList.remove(...ariaPressedFalse);
    portfolioFilter[i].classList.add(...ariaPressedTrue);
    let filter=portfolioFilter[i].getAttribute("data-filter");
    for(let j=0;j<items.length;j++){
        let category=items[j].getAttribute("data-category");
        items[j].classList.toggle("hidden",filter !=="all"&&category!==filter)
    }
    });
}

const scrollBtn=document.getElementById("scroll-to-top");
window.addEventListener("scroll",function(){
    let show=window.scrollY>400;
    scrollBtn.classList.toggle("opacity-0",!show);
    scrollBtn.classList.toggle("invisible",!show);
});
scrollBtn.addEventListener("click",function(){
    window.scrollTo({top:0,behavior:"smooth"});
});
