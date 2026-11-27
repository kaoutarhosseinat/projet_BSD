// ---- Auto-tests (exemples du sujet)
const TESTS = [
  ["César k=3", () => caesar("BONJOUR",3)==="ERQMRXU" && caesar("ERQMRXU",-3)==="BONJOUR" && caesarBrute("ERQMRXU")[2][1]==="BONJOUR" && caesarBrute("ABC").length===25],
  ["Substitution", () => subEnc("ATTAQUE","QWERTYUIOPASDFGHJKLZXCVBNM")==="QZZQJXT" && subDec("QZZQJXT","QWERTYUIOPASDFGHJKLZXCVBNM")==="ATTAQUE"],
  ["Transposition", () => transEnc("RENDEZVOUSAMIDI","PORTE")==="ESIEVMRZANOIDUD" && transDec("ESIEVMRZANOIDUD","PORTE")==="RENDEZVOUSAMIDI"],
  ["Aller-retour", () => transDec(transEnc("BONJOURTOUTLEMONDE","GLOBE"),"GLOBE").startsWith("BONJOURTOUTLEMONDE")]
];
document.getElementById("tests").innerHTML = TESTS.map(([n,f]) => { let ok=false; try{ok=f();}catch(e){} return `<span class="pill ${ok?"":"bad"}">${ok?"✓":"✗"} ${n}</span>`; }).join("");
