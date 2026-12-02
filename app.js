// ---- Interface
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tiles = (s,hl) => `<div class="tiles">${[...s].map(c=>`<span class="t ${hl?"hit":""}">${esc(c)}</span>`).join("")}</div>`;

const ACTIONS = {
  caesar: [["chiffrer","Chiffrer"],["dechiffrer","Déchiffrer"],["brute","Force brute (25 clés)"]],
  substitution: [["chiffrer","Chiffrer"],["dechiffrer","Déchiffrer"]],
  transposition: [["chiffrer","Chiffrer"],["dechiffrer","Déchiffrer"]],
  vigenere: [["chiffrer","Chiffrer"],["dechiffrer","Déchiffrer"],["casser","Casser (longueur connue)"],["casserauto","Casser (longueur inconnue, L = 2 à 10)"]]
};

function syncForm(){
  const a = $("algo").value, prev = $("action").value;
  $("action").innerHTML = ACTIONS[a].map(([v,l]) => `<option value="${v}">${l}</option>`).join("");
  if(ACTIONS[a].some(x => x[0] === prev)) $("action").value = prev;
  const act = $("action").value;
  $("cleBox").hidden = ["brute","casser","casserauto"].includes(act);
  $("lenBox").hidden = act !== "casser";
  $("cleLbl").textContent = a==="caesar" ? "Clé (nombre)" : a==="substitution" ? "Clé (26 lettres)" : a==="transposition" ? "Mot-clé" : "Clé (mot)";
  $("cle").placeholder = a==="caesar" ? "ex : 3" : a==="substitution" ? "ex : ABCDEFGHIGKLMNOPQRSTUVWXYZ" : a==="transposition" ? "ex : SOLIDE" : "ex : CLE";
  $("texteLbl").textContent = a==="vigenere" ? "Message (espaces et ponctuation conservés)" : "Message (A–Z, sans espaces ni accents)";
  $("texte").placeholder = a==="vigenere" ? "ex : ATTAQUE" : "ex : BONJOUR";
}
$("action").onchange = syncForm;
$("algo").onchange = () => {
  $("cle").value = "";           
  $("res").innerHTML = "";
  syncForm();
  $("cle").focus();
};

$("run").onclick = () => {
  const out = $("res"); out.innerHTML = "";
  try{
    const a = $("algo").value, act = $("action").value, raw = $("texte").value, k = $("cle").value.trim().toUpperCase();

    if(a === "vigenere"){
      if(!raw.trim()) throw new Error("Le message est vide.");
      if(act === "chiffrer" || act === "dechiffrer"){
        const r = act==="chiffrer" ? vigEnc(raw,k) : vigDec(raw,k);
        out.innerHTML = `<div class="outtxt">${esc(r)}</div>`;
      } else if(act === "casser"){
        const L = parseInt($("len").value, 10), key = crackVigenere(raw, L);
        out.innerHTML = `<div class="small">Clé trouvée (${key.length} lettres) :</div>${tiles(key,true)}<div class="small">Texte déchiffré :</div><div class="outtxt">${esc(vigDec(raw,key))}</div>`;
      } else {
        const {rows, best} = crackUnknownLength(raw);
        out.innerHTML = `<div class="scroll"><table><tr><th>L</th><th>Clé</th><th>Score</th><th>Début du texte</th></tr>` +
          rows.map(r => `<tr class="${r.L===best.L?"best":""}"><td>${r.L}</td><td>${r.key}</td><td>${r.score.toFixed(1)}</td><td>${esc(r.plain.slice(0,40))}</td></tr>`).join("") +
          `</table></div><p>Plus petite longueur lisible : <strong>L = ${best.L}</strong>, clé <strong>${best.key}</strong>.</p><div class="outtxt">${esc(best.plain)}</div>`;
      }
      return;
    }

    const t = clean(raw);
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