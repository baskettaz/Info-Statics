const menu=document.querySelector(".menu"),nav=document.querySelector(".nav nav");menu?.addEventListener("click",()=>nav.classList.toggle("open"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;document.querySelector(".progress")?.style.setProperty("width",`${h>0?scrollY/h*100:0}%`)},{passive:true});
document.querySelectorAll(".filter button").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter button").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");const f=btn.dataset.filter;document.querySelectorAll(".archive-card").forEach(c=>{c.style.display=f==="all"||c.dataset.type===f?"block":"none"})}));
