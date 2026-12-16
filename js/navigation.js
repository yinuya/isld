document.addEventListener("DOMContentLoaded",()=>{
 const menu=document.getElementById("menuPanel"),search=document.getElementById("searchPanel"),scrim=document.getElementById("scrim");
 const close=()=>{[menu,search].forEach(p=>{p?.classList.remove("open");p?.setAttribute("aria-hidden","true")});scrim?.classList.remove("open")};
 const open=p=>{if(!p)return;close();p.classList.add("open");p.setAttribute("aria-hidden","false");scrim?.classList.add("open")};
 document.getElementById("menuToggle")?.addEventListener("click",()=>menu?.classList.contains("open")?close():open(menu));
 document.getElementById("searchToggle")?.addEventListener("click",()=>search?.classList.contains("open")?close():(open(search),document.getElementById("searchInput")?.focus()));
 document.getElementById("menuClose")?.addEventListener("click",close);scrim?.addEventListener("click",close);document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
 document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("isld:view",{detail:b.dataset.view}));close()}));
 window.ISLDNavigation={close};
});

const searchPanel = document.getElementById("searchPanel");
searchPanel.querySelector("input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchPanel.classList.remove("open");
    searchPanel.setAttribute("aria-hidden", "true");
  }
});