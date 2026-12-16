(function(){
 const KEY="isld_settings";
 function apply(mode){const resolved=mode==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):mode;document.documentElement.dataset.theme=resolved;const s=JSON.parse(localStorage.getItem(KEY)||"{}");s.theme=mode;localStorage.setItem(KEY,JSON.stringify(s));const sel=document.getElementById("themeSelect");if(sel)sel.value=mode}
 window.ISLDTheme={apply};
 document.addEventListener("DOMContentLoaded",()=>{let s={};try{s=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(_){}const mode=s.theme||"system";apply(mode);const sel=document.getElementById("themeSelect");if(sel)sel.addEventListener("change",()=>apply(sel.value));if(window.matchMedia){matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if((JSON.parse(localStorage.getItem(KEY)||"{}").theme||"system")==="system")apply("system")})}});
})();