// ---- Interface
const $ = id => document.getElementById(id);
const tiles = (s,hl) => `<div class="tiles">${[...s].map(c=>`<span class="t ${hl?"hit":""}">${c}</span>`).join("")}</div>`;

function syncForm(){
  const a = $("algo").value;
  $("optBrute").hidden = a!=="caesar";
  if(a!=="caesar" && $("action").value==="brute") $("action").value="chiffrer";
  const brute = $("action").value==="brute";
  $("cleBox").hidden = brute;
  $("cleLbl").textContent = a==="caesar" ? "Clé (nombre)" : a==="substitution" ? "Clé (26 lettres)" : "Mot-clé";
  $("cle").placeholder = a==="caesar" ? "ex : 3" : a==="substitution" ? "ex : QWERTYUIOPASDFGHJKLZXCVBNM" : "ex : PORTE";
}
$("action").onchange = syncForm;
$("algo").onchange = () => {
  $("cle").value = "";           // on vide l'ancienne clé (le "3" du César n'est pas un mot-clé)
  $("res").innerHTML = "";
  syncForm();
  $("cle").focus();
};

$("run").onclick = () => {
  const out = $("res"); out.innerHTML = "";
  try{
    const a = $("algo").value, act = $("action").value, t = clean($("texte").value), k = $("cle").value.trim().toUpperCase();
    if(a==="caesar" && act==="brute"){
      out.innerHTML = `<div class="scroll"><table><tr><th>k</th><th>Texte</th></tr>${caesarBrute(t).map(([i,s])=>`<tr><td>${i}</td><td>${s}</td></tr>`).join("")}</table></div>`;
      return;
    }
    let r;
    if(a==="caesar"){ const n = parseInt(k,10); if(Number.isNaN(n)) throw new Error("La clé César doit être un nombre."); r = caesar(t, act==="chiffrer"?n:-n); }
    else if(a==="substitution") r = act==="chiffrer" ? subEnc(t,k) : subDec(t,k);
    else r = act==="chiffrer" ? transEnc(t,k) : transDec(t,k);
    out.innerHTML = tiles(r,true) + `<div class="small">${r.length} lettres</div>`;
  }catch(e){ const d=document.createElement("div"); d.className="err"; d.textContent=e.message; out.appendChild(d); }
};

syncForm();
