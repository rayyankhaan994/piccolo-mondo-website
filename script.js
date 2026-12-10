const menuItems=[
 {name:"Fruit platter small",category:"Starters",price:"{{price}}",description:"A colourful selection of seasonal fruits."},
 {name:"Piccolo mixed grill",category:"Main courses",price:"{{price}}",description:"A generous grill selection. Confirm ingredients and availability."},
 {name:"Classic Margherita",category:"Pizza",price:"{{price}}",description:"Tomato, mozzarella and fresh basil."},
 {name:"Chocolate dessert",category:"Desserts",price:"{{price}}",description:"A sweet finish to your meal."},
 {name:"Fresh juice",category:"Drinks",price:"{{price}}",description:"Freshly prepared. Choose your favourite flavour."},
 {name:"Signature mocktail",category:"Drinks",price:"{{price}}",description:"A refreshing non alcoholic drink."}
];
const menuGrid=document.getElementById("menuGrid");
function renderMenu(category="All"){
 const list=category==="All"?menuItems:menuItems.filter(x=>x.category===category);
 menuGrid.innerHTML=list.map((item,i)=>`<article class="menu-card"><div><div class="menu-card-top"><h3>${item.name}</h3><span class="price">${item.price}</span></div><p>${item.description}</p></div><button type="button" data-item="${item.name}">Add to enquiry +</button></article>`).join("");
 menuGrid.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>showToast(`${b.dataset.item} added to your enquiry list. Connect ordering to activate checkout.`)));
}
renderMenu();
document.getElementById("menuTabs").addEventListener("click",e=>{if(e.target.matches("button")){document.querySelectorAll(".menu-tabs button").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");renderMenu(e.target.dataset.category)}});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
let arabic=false;
document.getElementById("languageToggle").addEventListener("click",()=>{
 arabic=!arabic;document.documentElement.lang=arabic?"ar":"en";document.documentElement.dir=arabic?"rtl":"ltr";
 document.querySelectorAll("[data-en]").forEach(el=>el.innerHTML=arabic?el.dataset.ar:el.dataset.en);
 document.getElementById("languageToggle").textContent=arabic?"English":"العربية";
});
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3500)}
document.getElementById("reservationForm").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget;
 if(!form.reportValidity())return;
 const data=Object.fromEntries(new FormData(form).entries());
 const requests=JSON.parse(localStorage.getItem("piccoloDemoReservations")||"[]");requests.push({...data,submittedAt:new Date().toISOString(),status:"Demo request"});
 localStorage.setItem("piccoloDemoReservations",JSON.stringify(requests));
 document.getElementById("reservationStatus").textContent="Demo request saved in this browser. It has not been sent to the restaurant.";
 form.reset();
});
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelector('input[name="date"]').min=new Date().toISOString().slice(0,10);
