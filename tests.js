// ---- Auto-tests (exemples du sujet)
const TESTS = [
  ["César k=3", () => caesar("BONJOUR",3)==="ERQMRXU" && caesar("ERQMRXU",-3)==="BONJOUR" && caesarBrute("ERQMRXU")[2][1]==="BONJOUR" && caesarBrute("ABC").length===25],
  ["Substitution", () => subEnc("ATTAQUE","QWERTYUIOPASDFGHJKLZXCVBNM")==="QZZQJXT" && subDec("QZZQJXT","QWERTYUIOPASDFGHJKLZXCVBNM")==="ATTAQUE"],
  ["Transposition", () => transEnc("RENDEZVOUSAMIDI","PORTE")==="ESIEVMRZANOIDUD" && transDec("ESIEVMRZANOIDUD","PORTE")==="RENDEZVOUSAMIDI"],
  ["Aller-retour", () => transDec(transEnc("BONJOURTOUTLEMONDE","GLOBE"),"GLOBE").startsWith("BONJOURTOUTLEMONDE")]
];
const SAMPLE_FR = "LE CHIFFREMENT DE VIGENERE UTILISE UNE CLE QUI SE REPETE POUR DECALER CHAQUE LETTRE DU MESSAGE. CHAQUE COLONNE DU TEXTE EST ALORS CHIFFREE PAR UN SIMPLE DECALAGE DE CESAR, ET LA LETTRE LA PLUS FREQUENTE DE CHAQUE COLONNE CORRESPOND SOUVENT A LA LETTRE E. EN CALCULANT LA DISTANCE ENTRE CETTE LETTRE ET LE E ON RETROUVE LA LETTRE DE LA CLE. CETTE METHODE FONCTIONNE BIEN SUR UN TEXTE FRANCAIS ASSEZ LONG, MAIS ELLE PEUT SE TROMPER SUR UN MESSAGE TROP COURT.";
TESTS.push(
  ["Vigenère", () => vigEnc("ATTAQUE A L'AUBE","CLE")==="CEXCBYG L P'CFFG" && vigEnc("LA CLE, 14H","TP")==="EP VAX, 14W" && vigDec("CEXCBYG L P'CFFG","CLE")==="ATTAQUE A L'AUBE"],
  ["Casseur", () => crackVigenere(vigEnc(SAMPLE_FR,"CLEF"),4)==="CLEF"]
);

document.getElementById("tests").innerHTML = TESTS.map(([n,f]) => { let ok=false; try{ok=f();}catch(e){} return `<span class="pill ${ok?"":"bad"}">${ok?"✓":"✗"} ${n}</span>`; }).join("");