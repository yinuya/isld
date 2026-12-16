(function(){
 function normalise(v){return String(v??"").normalize("NFKD").toLocaleLowerCase().trim()}
 window.ISLDSearch={
  filter(entries,query){const q=normalise(query);if(!q)return Array.isArray(entries)?entries:[];return (Array.isArray(entries)?entries:[]).filter(e=>[e.title,e.type,e.language].some(v=>normalise(v).includes(q)))},
  renderHistory(container,onPick){if(!container)return;container.replaceChildren();const history=window.ISLDStorage?.getHistory?.()||[];history.forEach(q=>{const b=document.createElement("button");b.type="button";b.className="history-item";b.textContent=q;b.addEventListener("click",()=>onPick(q));container.appendChild(b)});if(!history.length){const hint=document.createElement("span");hint.className="history-empty";hint.textContent="Your recent searches will appear here.";container.appendChild(hint)}}
 };
})();