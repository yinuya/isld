document.addEventListener("DOMContentLoaded",()=>{
 const entry=ISLDStorage.selected(),video=document.getElementById("dictionaryVideo"),error=document.getElementById("videoError"),fav=document.getElementById("favoriteButton");
 const showError=()=>error?.classList.remove("hidden");
 document.getElementById("backButton")?.addEventListener("click",()=>{let fallback="index.html";try{fallback=sessionStorage.getItem("isld_return_url")||fallback}catch(_){}if(history.length>1)history.back();else location.href=fallback});
 if(!entry){document.getElementById("videoTitle").textContent="No video selected";showError();if(fav)fav.disabled=true;return}
 document.title=(entry.title||"Video")+" — ISLD App";document.getElementById("videoTitle").textContent=entry.title||"Untitled entry";
 if(entry.videoUrl){video.src=entry.videoUrl;video.addEventListener("error",showError);video.load()}else showError();
 const update=()=>{const ids=ISLDStorage.getFavorites(),yes=ids.includes(entry.id);fav.textContent=yes?"★ Remove from favorites":"☆ Add to favorites";fav.setAttribute("aria-pressed",String(yes))};
 update();fav?.addEventListener("click",()=>{let ids=ISLDStorage.getFavorites();ids=ids.includes(entry.id)?ids.filter(id=>id!==entry.id):[...ids,entry.id];ISLDStorage.setFavorites(ids);update()});
});