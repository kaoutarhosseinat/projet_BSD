// Algorithmes : César, substitution, transposition (aucune bibliothèque)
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
