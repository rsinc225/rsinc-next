# Captures de l'application RSINC+ sur le site

La liste des écrans (fichier, écran attendu, texte alternatif, légende) vit à un seul endroit : `src/lib/screens.ts`. Ce document ne donne que la marche à suivre.

## Règles
- Captures réelles de l'application RSINC+ (versions 2.8.6 et 2.8.8), publiées telles quelles : décision de Ni-san du 05/12/2026, aucune retouche du contenu (aucun masquage, aucune barre). Cela vaut aussi pour la capture du récapitulatif `1000893464` : le propriétaire du dépôt, interrogé sur les informations visibles (abonné, décodeur, téléphone), a confirmé le 05/12 que c'est son propre compte. Rien de tout cela n'est recopié dans les textes alternatifs ni dans les documents du dépôt. Les fichiers d'origine restent hors dépôt, à la résolution d'origine.
- Deux formats, chacun redimensionné au rapport de la capture d'origine, sans recadrage :
  - 1080 x 2400 (rapport 9:20) vers 720 x 1600 : `265535`, `265537`, `265542`, `265544`, `285998` ;
  - 1080 x 2340 (rapport 9:19,5, déjà celui du cadre) vers 720 x 1560 : `1000893464`, `1000893465`, `1000893466`, `1000914996`, `1000914999`, `1000915001`, `1000915006`. Ces fichiers déclarent leur taille dans `screens.ts` (champ `image`) ; les autres prennent `SCREEN_IMAGE`.
- Fabrication (identique pour tous) : Pillow, `Image.resize(..., LANCZOS)`, `save(..., "JPEG", quality=82, optimize=True, progressive=True, subsampling=2)` (JPEG progressif, 4:2:0). Les métadonnées (EXIF, profil ICC) ne sont pas recopiées. Vérifié : cette recette redonne octet pour octet `265535.jpg` (85 331 octets) à partir de la capture d'origine. Les fichiers sont déposés dans `public/screens/` sous le nom de la capture d'origine.
- Le cadre du téléphone est en 9:19,5 : l'image le couvre (`object-fit: cover`) et se recadre par le BAS (`object-position: top`), jamais par le haut, pour garder la barre d'état.
- Les captures sont les mêmes quel que soit le thème du site : prendre l'application en thème clair.

## Remplacer un écran
1. Redimensionner la nouvelle capture à 720 de large avec la recette ci-dessus (1600 de haut pour une capture 9:20, 1560 pour une capture 9:19,5 ; dans ce second cas renseigner `image` dans `screens.ts`) et la déposer dans `public/screens/`.
2. Dans `src/lib/screens.ts`, changer `file`, `expected`, `alt` et `caption` de l'écran. La légende n'est écrite qu'à cet endroit : l'accueil et le portfolio la lisent (`PhoneFrame withCaption`). Les parcours du portfolio (`src/content/rsinc-plus.ts`) ne citent que l'identifiant de l'écran.
3. Un fichier manquant fait échouer le build (`Capture manquante : public/screens/<fichier>`) : le site ne montre jamais un écran de remplacement.

## Légende commune
Le pied de légende est la constante `SCREENS_DISCLAIMER` de `src/lib/screens.ts` (versions 2.8.6 et 2.8.8, mention « pas une application officielle de CANAL+ ni de CanalBox », marques et logos).

## Comptes différents
Les captures ne viennent pas toutes du même compte : les soldes et les noms affichés diffèrent d’une série à l’autre (2.8.6 et 2.8.8). C'est pourquoi le pied de légende ne dit plus « compte de RSINC ».
