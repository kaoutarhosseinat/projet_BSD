# CryptoBox: brique 1

Outil web de chiffrement classique, développé pour le TP 1 de BIOCRYPTO.
Tout est codé à la main, sans aucune bibliothèque de cryptographie.

## Fonctionnalités

- **César** : chiffrer, déchiffrer, et force brute qui teste les 25 clés
- **Substitution** : chiffrer et déchiffrer avec une clé de 26 lettres
- **Transposition par colonnes** : chiffrer et déchiffrer avec un mot-clé
- Vérification des entrées avec des messages d'erreur clairs
- Auto-tests affichés dans la page avec les exemples du sujet
- Thème clair et sombre automatique

## Lancer le projet

Il n'y a rien à installer.

1. Télécharger ou cloner le dépôt
2. Ouvrir `index.html` dans un navigateur

## Utilisation

1. Choisir l'algorithme (César, Substitution ou Transposition)
2. Choisir l'action (Chiffrer, Déchiffrer, ou Force brute pour César)
3. Saisir le message et la clé
4. Cliquer sur **Calculer**

Pour retirer plusieurs couches de chiffrement, il faut utiliser **Déchiffrer** à chaque étape, en commençant par la dernière couche appliquée.

## Conventions

- Lettres majuscules A à Z uniquement, sans espaces ni accents
- **César** : `C = (M + k) mod 26`
- **Substitution** : la clé est un alphabet de 26 lettres. A est remplacé par la 1re lettre de la clé, B par la 2e, etc.
- **Transposition** : le message est écrit en lignes sous le mot-clé (la dernière ligne est complétée par des `X`). Les colonnes sont numérotées dans l'ordre alphabétique des lettres du mot-clé, puis lues de haut en bas dans cet ordre.

## Exemples

| Algorithme | Clé | Message | Résultat |
|---|---|---|---|
| César | `3` | `BONJOUR` | `ERQMRXU` |
| Substitution | `QWERTYUIOPASDFGHJKLZXCVBNM` | `ATTAQUE` | `QZZQJXT` |
| Transposition | `PORTE` | `RENDEZVOUSAMIDI` | `ESIEVMRZANOIDUD` |

## Structure du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `style.css` | Mise en forme |
| `crypto.js` | Algorithmes (César, substitution, transposition) |
| `tests.js` | Auto-tests avec les exemples du sujet |
| `app.js` | Interface et gestion des boutons |

## Tests

Les 4 auto-tests s'exécutent à l'ouverture de la page et s'affichent en bas sous forme de pastilles : ✓ si le test passe, ✗ sinon.

## Auteurs

Binôme 28 : HOSSEINAT Kaoutar, BEGGAH Khadidja.
