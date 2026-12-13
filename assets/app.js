(function(){
"use strict";
var cfg=window.KOTAMA_OFFICIAL_CONFIG;
if(cfg&&typeof cfg.gameUrl==="string"){try{var url=new URL(cfg.gameUrl,location.href);if(url.protocol==="https:"||url.protocol==="http:"){document.querySelectorAll("[data-game-link]").forEach(function(a){a.href=url.href});}}catch(e){}}
var menu=document.querySelector(".menu-btn"),nav=document.getElementById("nav");
if(menu&&nav){menu.addEventListener("click",function(){var open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.addEventListener("click",function(e){if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}});}
var cards=document.querySelectorAll(".character-card"),img=document.getElementById("stage-img"),name=document.getElementById("stage-name"),role=document.getElementById("stage-role"),desc=document.getElementById("stage-desc"),tags=document.getElementById("stage-tags");
cards.forEach(function(card){card.addEventListener("click",function(){
cards.forEach(function(c){c.classList.remove("is-active")});card.classList.add("is-active");
img.classList.add("switching");
setTimeout(function(){img.src=card.dataset.img;img.alt=card.dataset.name+"の立ち絵";name.textContent=card.dataset.name;role.textContent=card.dataset.role;desc.textContent=card.dataset.desc;
tags.innerHTML="";card.dataset.tags.split(",").forEach(function(t){var s=document.createElement("span");s.textContent=t;tags.appendChild(s);});
img.onload=function(){img.classList.remove("switching")};setTimeout(function(){img.classList.remove("switching")},350);},180);});});
var dialog=document.getElementById("lightbox");
if(dialog){var dimg=dialog.querySelector("img"),cap=dialog.querySelector("p");
document.querySelectorAll("[data-lightbox]").forEach(function(b){b.addEventListener("click",function(){dimg.src=b.dataset.lightbox;dimg.alt=b.dataset.caption;cap.textContent=b.dataset.caption;dialog.showModal();});});
dialog.querySelector(".lightbox-close").addEventListener("click",function(){dialog.close()});
dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close()});}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("visible");io.unobserve(en.target);}});},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});}
else{document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("visible")});}
})();
