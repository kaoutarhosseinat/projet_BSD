
const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const clean = s => s.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Z]/g,"");

function check(t){
  if(!t) throw new Error("Le message est vide.");
  if(!/^[A-Z]+$/.test(t)) throw new Error("Le message doit contenir uniquement des lettres A–Z, sans espaces ni accents.");
  return t;
}
function checkSubKey(k){
  if(!/^[A-Z]{26}$/.test(k) || new Set(k).size !== 26) throw new Error("La clé doit contenir les 26 lettres de l’alphabet, une seule fois chacune.");
  return k;
}
function checkWord(k){
  if(!/^[A-Z]+$/.test(k)) throw new Error("Le mot-clé doit contenir uniquement des lettres A–Z.");
  return k;
}

// César : C = (M + k) mod 26
const caesar = (t,k) => [...check(t)].map(c => A[(((A.indexOf(c)+k)%26)+26)%26]).join("");
const caesarBrute = t => { const o = []; for(let k=1;k<=25;k++) o.push([k, caesar(t,-k)]); return o; };

// Substitution : A -> 1re lettre de la clé, etc.
const subEnc = (t,key) => { checkSubKey(key); return [...check(t)].map(c => key[A.indexOf(c)]).join(""); };
const subDec = (t,key) => { checkSubKey(key); return [...check(t)].map(c => A[key.indexOf(c)]).join(""); };

// Transposition par colonnes
function order(key){ return [...key].map((c,i)=>[c,i]).sort((a,b)=> a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]).map(x=>x[1]); }
function transEnc(t,key){
  checkWord(key); check(t);
  const L = key.length, rows = Math.ceil(t.length/L);
  t = t.padEnd(rows*L,"X");
  return order(key).map(j => { let s=""; for(let r=0;r<rows;r++) s+=t[r*L+j]; return s; }).join("");
}
function transDec(t,key){
  checkWord(key); check(t);
  const L = key.length, n = t.length, full = Math.floor(n/L), extra = n%L;
  const grid = Array(n); let p = 0;
  for(const j of order(key)){
    const h = full + (j<extra?1:0);
    for(let r=0;r<h;r++) grid[r*L+j] = t[p++];
  }
  return grid.join("");
}

// ---- Vigenère

const normalizeText = s => s.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const lettersOnly = s => [...normalizeText(s)].filter(c => A.includes(c));

function vigenere(text, key, sign){          
  key = checkWord(normalizeText(key).trim());
  let i = 0;
  return [...normalizeText(text)].map(c => {
    if(!A.includes(c)) return c;            
    const shift = A.indexOf(key[i % key.length]); i++;
    return A[(((A.indexOf(c) + sign*shift) % 26) + 26) % 26];
  }).join("");
}
const vigEnc = (t,k) => vigenere(t,k,+1);
const vigDec = (t,k) => vigenere(t,k,-1);

// ---- Casseur de Vigenère 

function crackVigenere(text, L){
  const s = lettersOnly(text);
  if(!Number.isInteger(L) || L < 1) throw new Error("La longueur de la clé doit être un entier supérieur ou égal à 1.");
  if(s.length < L) throw new Error("Le texte est trop court pour cette longueur de clé.");
  let key = "";
  for(let j=0; j<L; j++){
    const count = Array(26).fill(0);
    for(let i=j; i<s.length; i+=L) count[A.indexOf(s[i])]++;
    let best = 0;
    for(let c=1; c<26; c++) if(count[c] > count[best]) best = c;
    key += A[(best - A.indexOf("E") + 26) % 26];
  }
  return key;
}

const FR_ORDER = "ESAITNRULODCMPVQFBGHJXYZKW";
const frScore = t => { const s = lettersOnly(t); return s.reduce((a,c)=>a+26-FR_ORDER.indexOf(c),0) / Math.max(1,s.length); };

function crackUnknownLength(text){
  const rows = [];
  for(let L=2; L<=10; L++){
    const key = crackVigenere(text, L), plain = vigDec(text, key);
    rows.push({L, key, plain, score: frScore(plain)});
  }
  const max = Math.max(...rows.map(r=>r.score));
  const best = rows.find(r => r.score >= max - 0.5); 
  return {rows, best};
}