# CryptoBox: brique 1

Outil web de chiffrement classique, développé pour le TP 1 de BIOCRYPTO.
Tout est codé à la main, sans aucune bibliothèque de cryptographie.

## Fonctionnalités

- **César** : chiffrer, déchiffrer, et force brute qui teste les 25 clés
- **Substitution** : chiffrer et déchiffrer avec une clé de 26 lettres
- **Transposition par colonnes** : chiffrer et déchiffrer avec un mot-clé
- **Vigenère** : chiffrer et déchiffrer avec un mot-clé, en conservant les espaces et la ponctuation
- **Casseur de Vigenère** : analyse de fréquences avec longueur de clé connue, ou longueur inconnue (L = 2 à 10)
- Vérification des entrées avec des messages d'erreur clairs


## Lancer le projet

Il n'y a rien à installer.

1. Télécharger ou cloner le dépôt
2. Ouvrir `index.html` dans un navigateur

## Utilisation

1. Choisir l'algorithme (César, Substitution, Transposition ou Vigenère)
2. Choisir l'action (Chiffrer, Déchiffrer, Force brute pour César, Casser pour Vigenère)
3. Saisir le message et la clé (ou la longueur de la clé pour « Casser (longueur connue) »)
4. Cliquer sur **Calculer**

Pour retirer plusieurs couches de chiffrement, il faut utiliser **Déchiffrer** à chaque étape, en commençant par la dernière couche appliquée.

## Conventions

- **César, substitution, transposition** : lettres majuscules A à Z uniquement. Les espaces et les accents sont retirés avant le calcul.
- **Vigenère** : les accents sont retirés, mais les espaces, la ponctuation et les chiffres sont conservés tels quels. La clé n'avance que sur les lettres.
- **César** : `C = (M + k) mod 26`
- **Substitution** : la clé est un alphabet de 26 lettres. A est remplacé par la 1re lettre de la clé, B par la 2e, etc.
- **Transposition** : le message est écrit en lignes sous le mot-clé (la dernière ligne est complétée par des `X`). Les colonnes sont numérotées dans l'ordre alphabétique des lettres du mot-clé, puis lues de haut en bas dans cet ordre.
- **Vigenère** : chaque lettre est décalée de la valeur de la lettre correspondante de la clé, répétée en boucle.
- **Casseur** : pour chaque position de la clé, la lettre la plus fréquente de la colonne est supposée être un `E`. Avec une longueur inconnue, on teste L = 2 à 10 et on garde la plus petite longueur dont le texte obtenu a un bon score de fréquences françaises. Cette méthode demande un texte français assez long.

## Exemples

| Algorithme | Clé | Message | Résultat |
|---|---|---|---|
| César | `3` | `BONJOUR` | `ERQMRXU` |
| Substitution | `QWERTYUIOPASDFGHJKLZXCVBNM` | `ATTAQUE` | `QZZQJXT` |
| Transposition | `PORTE` | `RENDEZVOUSAMIDI` | `ESIEVMRZANOIDUD` |
| Vigenère | `CLE` | `ATTAQUE A L'AUBE` | `CEXCBYG L P'CFFG` |

## Structure du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `style.css` | Mise en forme |
| `crypto.js` | Algorithmes (César, substitution, transposition, Vigenère et casseur) |
| `app.js` | Interface et gestion des boutons |

## Auteurs

Binôme 28 : HOSSEINAT Kaoutar, BEGGAH Khadidja.
