---
theme: default
title: Reconstruction 3D
routerMode: hash
aspectRatio: 4/3
canvasWidth: 1000
download: false
colorSchema: light
mdc: true
transition: none
layout: cover
---

<img src="/figures/logo_cpe.svg" style="height:2.2em;margin:0 auto 1em auto" />

# Majeure IMI – S9

## Acquisition, calibrage et reconstruction 3D

### Reconstruction 3D

<br>

A. Gautheron — CPE/CREATIS — I418

arthur.gautheron@cpe.fr

2025 – 2026

---

# Sommaire

<div style="line-height:2">

1. Introduction
2. Correspondance & Points d'intérêt
   - Détection
   - Description
   - Appariement
   - Take-Home Message
3. Reconstruction 3D
   - Géométrie épipolaire
   - Estimation de la profondeur en stéréovision
4. Conclusion
   - TP : Odométrie par stéréovision

</div>

---

# Introduction

**Restauration de la structure à partir d'une seule vue**

<img src="/tikz/p00_1.svg" class="fig" style="width:95%;margin:1.2em auto" />

**Pourquoi est-ce si difficile ?**

<span class="small">Ambiguïté intrinsèque du mappage de la 3D vers l'image (2D)</span>

<SlideCredit>Fei-Fei Li</SlideCredit>

---

# Introduction

**Restauration de la structure à partir d'une seule vue**

<span class="small">Ambiguïté intrinsèque du mappage de la 3D vers l'image (2D)</span>

<img src="/figures/Pise3D.jpeg" class="fig" style="width:50%;margin-top:1.5em" />

<SlideCredit>Fei-Fei Li</SlideCredit>

---

# Introduction

<div style="text-align:center"><b>Deux yeux ça aide !</b></div>

<div class="row" style="margin-top:2em">
  <img src="/figures/GD_Left.png" style="width:35%" />
  <img src="/figures/GD_Right.png" style="width:35%" />
</div>

<SlideCredit>Fei-Fei Li</SlideCredit>

---

# Introduction

<div style="text-align:center">

**Deux yeux ça aide !**

<img src="/tikz/p01_1.svg" class="fig" style="width:80%" />

$$P=\ell \times \ell'\ \ \textcolor{red}{[\text{Eq. 1}]}$$

C'est ce qu'on appelle <span class="red">triangulation</span>

</div>

<SlideCredit>Fei-Fei Li</SlideCredit>

---

# Introduction

<div style="text-align:center"><b>Triangulation</b></div>

Trouver $P^*$ qui minimise $d^2(p,MP^*)+d^2(p',M'P^*)$ <span class="red">[Eq. 2]</span>

<img src="/tikz/p02_1.svg" class="fig" style="width:80%;margin-top:1em" />

<SlideCredit>Fei-Fei Li</SlideCredit>

---

# Introduction

<div class="row">
  <img src="/figures/3DRecoEx1.png" />
  <img src="/figures/3DRecoEx2.png" />
</div>

---

# Introduction<br><span class="sub">Structure par mouvement</span>

<img src="/tikz/pp_pipeline.svg" class="fig" style="width:100%;margin:1em 0" />

<div class="small">

Nous aborderons la première partie de ce pipeline, MVG, mais uniquement avec deux vues.

- Sortie de MVG : **nuage de points** et **positions et orientations des caméras**
- Sortie de MVS : une **surface maillée avec des couleurs**

</div>

<SlideCredit>Pascal Monasse</SlideCredit>

---

# Introduction

<div style="text-align:center"><b>Géométrie Multi-vues</b></div>

- **Géométrie de la caméra :** à partir de points correspondants dans deux images, déterminer les matrices, la position et la pose de la caméra. (*voir Calibrage*)
- **Correspondance :** étant donné un point p dans une image, comment puis-je trouver le point correspondant p' dans une autre image ? (*Aujourd'hui : Partie 1*)
- **Géométrie de scène :** trouver les coordonnées d'un point 3D à partir de sa projection dans 2 ou plusieurs images. (*Aujourd'hui : Partie 2*)

---

# Correspondance & Points d'intérêt<br><span class="sub">Précédemment ...</span>

<div class="row">
  <img src="/figures/fournaise_1_kp.png" />
  <img src="/figures/fournaise_2_kp.png" />
</div>

<div style="text-align:center;font-size:2em;color:magenta;line-height:1">↓</div>

<img src="/figures/fig_fournaise.png" class="fig" style="width:95%" />

<div class="small" style="text-align:center">Extraction de descripteurs/points d'intérêt et recalage basé sur les primitives</div>

<SlideCredit kind="image">E. Van Reeth</SlideCredit>

---

# Correspondance & Points d'intérêt

<div style="text-align:center"><b>La correspondance d'images : un problème difficile</b></div>

<div class="row" style="margin-top:1.5em;align-items:flex-start">
  <img src="/figures/harris_p4_left.png" style="flex:0 0 25%" />
  <img src="/figures/harris_p4_right.png" style="flex:0 0 70%" />
</div>

<SlideCredit>Fei-Fei Li</SlideCredit>

---

# Correspondance & Points d'intérêt<br><span class="sub">Quelques exemples</span>

<div style="text-align:center"><b>La correspondance d'images : un problème difficile</b></div>

<div class="row" style="margin-top:1em">
  <img src="/figures/trevi_DivaSian.png" style="flex:0 0 45%" />
  <img src="/figures/trevi_swashford.png" style="flex:0 0 40%" />
</div>

<div class="tiny" style="text-align:center">par Diva Sian (gauche) et swashford (droite)</div>

<SlideCredit>Steve Seitz</SlideCredit>

---

# Correspondance & Points d'intérêt<br><span class="sub">Quelques exemples</span>

<div style="text-align:center"><b>Cas plus compliqué</b></div>

<div class="row" style="margin-top:1em">
  <img src="/figures/trevi_DivaSian.png" style="flex:0 0 45%" />
  <img src="/figures/trevi_scgbt.png" style="flex:0 0 48%" />
</div>

<div class="tiny" style="text-align:center">par Diva Sian (gauche) et scgbt (droite)</div>

<SlideCredit>Steve Seitz</SlideCredit>

---

# Correspondance & Points d'intérêt<br><span class="sub">Quelques exemples</span>

<div style="text-align:center"><b>Encore plus compliqué ?</b></div>

<div class="row" style="margin-top:1em">
  <img src="/figures/rover_left.png" />
  <img src="/figures/rover_right.png" />
</div>

<div class="tiny" style="text-align:center">Images NASA Mars Rover</div>

<SlideCredit>Steve Seitz</SlideCredit>

---

# Correspondance & Points d'intérêt<br><span class="sub">Quelques exemples</span>

<div style="text-align:center"><b>Réponse ci-dessous</b> <span class="small">(Recherchez les carrés de couleur)</span></div>

<div class="row" style="margin-top:1em">
  <img src="/figures/rover_left_sift.png" />
  <img src="/figures/rover_right_sift.png" />
</div>

<div class="tiny" style="text-align:center">Images NASA Mars Rover avec SIFT features matching (Figure par Noah Snavely)</div>

<SlideCredit>Steve Seitz</SlideCredit>

---

# Avantages d'utiliser des éléments locaux

<div class="small">

- Les représentations globales présentent des limites importantes
- À la place, décrire et faire correspondre uniquement les régions locales
- Robustesse accrue pour :

</div>

<div style="margin-left:2em">

<div class="row" style="justify-content:flex-start;margin:.6em 0"><span style="flex:0 0 12em">– Occlusions</span><img src="/figures/harris_p9_occlusion.png" style="flex:0 0 25%;width:25%" /></div>
<div class="row" style="justify-content:flex-start;margin:.6em 0"><span style="flex:0 0 12em">– Articulation</span><img src="/figures/harris_p9_articulation.png" style="flex:0 0 30%;width:30%" /></div>
<div class="row" style="justify-content:flex-start;margin:.6em 0"><span style="flex:0 0 12em">– Variations intra-catégorie</span><img src="/figures/harris_p9_intraclass.png" style="flex:0 0 35%;width:35%" /></div>

</div>

<SlideCredit>Fei-Fei Li</SlideCredit>

---

# Correspondance & Points d'intérêt<br><span class="sub">Approche générale</span>

<div class="row">
  <img src="/figures/local_features_p2.png" style="flex:0 0 48%" />
  <div class="small">

1. Trouver un ensemble de points d'intérêts distinctifs
2. Définir une région autour de chaque point d'intérêt
3. Extraire et normaliser le contenu de la région
4. Calculer un descripteur local à partir de la région normalisée
5. Faire correspondre les descripteurs locaux

</div>
</div>

<SlideCredit>Bastian Leibe</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Prérequis communs</span>

- Problème 1
  - <span class="small">Détecter les même points *indépendamment* dans chaque image</span>

<img src="/figures/problem_reproductibilite.png" class="fig" style="width:70%;margin:1em auto" />

<div style="text-align:center">

<b class="red">Aucune chance d'association</b>

<Important>Nous avons besoin d'un détecteur <u>répétable</u></Important>

</div>

<SlideCredit>Darya Frolova, Denis Simakov</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Prérequis communs</span>

- Problème 1
  - <span class="small">Détecter les même points *indépendamment* dans chaque image</span>
- Problème 2
  - <span class="small">Pour chaque point reconnaître correctement celui qui lui correspond</span>

<img src="/figures/problem_appariement.png" class="fig" style="width:70%;margin:1em auto" />

<div style="text-align:center">

<Important>Nous avons besoin d'un descripteur fiable et distinctif !</Important>

</div>

<SlideCredit>Darya Frolova, Denis Simakov</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Caractéristiques des bons points d'intérêt</span>

<div class="row" style="margin-bottom:.5em">
  <img src="/figures/Mountain_Left.jpg" style="flex:0 0 33%" />
  <img src="/figures/Mountain_Right.jpg" style="flex:0 0 33%" />
</div>

<Important>

- <span class="small">Répétabilité</span><br><span class="tiny">Peut être trouvé malgré les transformations géométriques et photométriques</span>
- <span class="small">Saillance/Unicité</span><br><span class="tiny">Chaque point est distinct</span>
- <span class="small">Compacité et Efficience</span><br><span class="tiny">Beaucoup moins de points clés que de pixels dans l'image</span>
- <span class="small">Localité</span><br><span class="tiny">Occupe une petite partie de l'image ; résistant à l'encombrement et à l'occlusion</span>

</Important>

<SlideCredit>O. Russakovsky, V. Ramaswamy</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Transformations d'image</span>

- Géométrique
  - Rotation <img src="/figures/Rotation.png" style="width:28%;margin-left:6em;vertical-align:middle" />
  - Échelle <img src="/figures/Scale.png" style="width:28%;margin-left:6em;vertical-align:middle" />
- Photométrique
  - Changement d'intensité <img src="/figures/Photometrics.png" style="width:28%;margin-left:2em;vertical-align:middle" />

<SlideCredit>Noah Snavely</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Invariance et équivariance</span>

<div class="small">

Nous voulons que les emplacements détectés soient invariants par rapport aux transformations photométriques et équivariants par rapport aux transformations géométriques.

</div>

<div class="row" style="align-items:flex-start">
  <div class="small" style="flex:0 0 58%">

- **Invariance** : l'image est transformée et les emplacements des coins ne changent pas.
- **Équivariance** : si nous avons deux versions transformées de la même image, les caractéristiques doivent être détectées aux emplacements correspondants.

</div>
  <img src="/figures/Harris_Girafe.jpg" style="flex:0 0 40%" />
</div>

<div class="small" style="margin-top:1em"><i>(Parfois, « invariant » et « équivariant » sont tous deux appelés « invariant »).<br>(Parfois, « équivariant » est appelé « covariant »).</i></div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Les points d'intérêt</span>

<div class="row" style="align-items:flex-start;text-align:center">
  <div>

Angles

<img src="/tikz/p04_1.svg" style="width:45%;margin:.5em auto;display:block" />
<img src="/figures/Corner_example.png" style="width:50%;margin:.5em auto;display:block" />

</div>
  <div>

Blobs

<img src="/tikz/p05_1.svg" style="width:45%;margin:.5em auto;display:block" />
<img src="/figures/Blob.jpg" style="width:50%;margin:.5em auto;display:block" />

</div>
</div>

<SlideCredit kind="image">Noah Snavely</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Grandes familles de détecteurs</span>

<table class="data" style="margin-top:1em">
<tr><th>Détecteurs d'angles</th><th>Détecteurs de blobs</th></tr>
<tr><td>Hessian & Harris <sup>[Bea78, Har88]</sup></td><td>Laplacian, DoG <sup>[Lin98, Low99]</sup></td></tr>
<tr><td>Harris-/Hessian-Laplace <sup>[Mik01]</sup></td><td>Harris-/Hessian-Affine <sup>[Mik04]</sup></td></tr>
<tr><td>EBR and IBR <sup>[Tuy04]</sup></td><td>MSER <small>(Régions extrêmes maximales stables)</small> <sup>[Mat02]</sup></td></tr>
<tr><td>--</td><td>Régions saillantes (SRD) <sup>[Kad01]</sup></td></tr>
</table>

<div class="small" style="margin-top:1.5em">Ces détecteurs sont devenus un élément fondamental pour de nombreuses applications récentes dans le domaine de la vision par ordinateur.</div>

<SlideCredit>Bastian Leibe</SlideCredit>

---

# Détection de points d'intérêt<br><span class="sub">Détection d'angles : concepts</span>

<div class="small">

- Nous devrions facilement reconnaître ce point en regardant à travers une petite fenêtre
- Déplacer une fenêtre dans *n'importe quelle* direction devrait entraîner *un changement important* d'intensité

</div>

<div class="row" style="align-items:flex-start;text-align:center;margin-top:1em">
  <div>
    <img src="/figures/Corner_Flat.png" style="width:75%" />
    <div class="small">Région « plate » : aucun changement dans toutes les directions</div>
  </div>
  <div>
    <img src="/figures/Corner_Edge.png" style="width:75%" />
    <div class="small">« bord » : aucun changement le long de la direction du bord</div>
  </div>
  <div>
    <img src="/figures/Corner_Harris.png" style="width:75%" />
    <div class="small">« coin » : changement significatif dans toutes les directions</div>
  </div>
</div>

---

# Descripteurs de points d'intérêts

<div class="small">

- ✔ Nous savons comment détecter les points
- ◆ Question suivante : **Comment les décrire pour les faire correspondre ?**

</div>

<img src="/figures/ImageMatch.png" class="fig" style="width:65%;margin:.5em auto" />

Plusieurs possibilités

<div class="small">

- Option simple : appairer la fenêtre carrée autour du point
- Approche de l'état de l'art : SIFT

</div>

<SlideCredit>Bastian Leibe, Noah Snavely & Kristen Grauman</SlideCredit>

---

# Descripteurs de points d'intérêts<br><span class="sub">Invariance & Discriminabilité</span>

<div class="small">

- **Invariance :** Le descripteur ne doit pas changer même si l'image est transformée :
  - Géométrique : rotation/échelle
  - Photométrique : exposition/intensité

<br><br>

- **Discriminabilité :** Le descripteur doit être unique pour chaque point.

</div>

<SlideCredit>Bastian Leibe, Noah Snavely & Kristen Grauman</SlideCredit>

---

# Descripteurs de points d'intérêts<br><span class="sub">Patchs bruts comme descripteurs locaux</span>

<div class="row">
  <img src="/figures/raw_patches_descriptor.png" style="flex:0 0 40%" />
  <div>

La manière la plus simple de décrire le voisinage autour d'un point d'intérêt est d'écrire la liste des intensités pour former un vecteur de caractéristiques.

<br>

Mais cela est très sensible aux moindres décalages et rotations.

</div>
</div>

<SlideCredit>Kristen Grauman</SlideCredit>

---

# Descripteurs de points d'intérêts<br><span class="sub">Liste des descripteurs de points d'intérêt</span>

- **Scale Invariant Feature Transform (SIFT)**
- Speed-Up Robust Feature (SURF)
- Histogram of Oriented Gradient (HOG)
- Gradient Location Orientation Histogram (GLOH)
- PCA-SIFT
- Pyramidal HOG (PHOG)
- Binary Robust Independent Elementary Features (BRIEF)
- ORB : une alternative efficace à SIFT ou SURF [Rub11]
- Autres… (shape Context, Steerable filters, Spin images).

<div class="tiny" style="margin-top:1em">En savoir plus sur le <a href="http://www.cs.cmu.edu/~16385/lectures/lecture6.pdf" target="_blank">design de descripteurs</a></div>

---

# Descripteurs de points d'intérêts<br><span class="sub">Descripteur SIFT [Low04]</span>

Utilise des histogrammes pour regrouper les pixels dans des sous-zones en fonction de leur orientation.

<img src="/tikz/p06_1.svg" class="fig" style="width:85%;margin-top:.5em" />

<SlideCredit>Kristen Grauman</SlideCredit>

---

# Descripteurs de points d'intérêts<br><span class="sub">Descripteur SIFT [Low04]</span>

<img src="/tikz/p07_1.svg" class="fig" style="width:100%;margin-top:1em" />

<div class="tiny" style="text-align:center"><a href="http://www.vlfeat.org/overview/sift.html" target="_blank">http://www.vlfeat.org/overview/sift.html</a></div>

<SlideCredit>Kristen Grauman</SlideCredit>

---

# Descripteurs de points d'intérêts<br><span class="sub">Descripteur SIFT [Low04]</span>

<div class="small">

Technique de correspondance extrêmement robuste

- Peut gérer les changements de point de vue
  - *Rotation hors plan pouvant atteindre environ 60 degrés*
- Peut gérer des changements importants d'éclairage
  - *Parfois même entre le jour et la nuit (ci-dessous)*
- Rapide et efficace : peut fonctionner en temps réel
- Nombreux codes disponibles <span class="tiny">(OpenCV, ou <a href="http://www.vlfeat.org/overview/sift.html" target="_blank">vlfeat</a>)</span>

</div>

<div class="row" style="margin-top:1em">
  <img src="/figures/SIFT_night.png" style="flex:0 0 40%" />
  <img src="/figures/SIFT_day.png" style="flex:0 0 40%" />
</div>

<SlideCredit>Steve Seitz</SlideCredit>

---

# Appariement de descripteurs d'intérêts

<div class="row">
  <img src="/figures/good_detections_left.png" />
  <img src="/figures/good_detections_right.png" />
</div>

<div style="text-align:center;margin-top:1em">Quels descripteurs s'apparient ?</div>

<SlideCredit>Ioannis Gkioulekas</SlideCredit>

---

# Appariement de descripteurs d'intérêts

<div class="small">

Étant donné un descripteur dans I<sub>1</sub>, comment trouver la meilleure correspondance dans I<sub>2</sub> ?

<br>

**Grandes étapes :**

1. Définir une fonction de distance qui compare deux descripteurs
2. Tester tous les descripteurs, trouver celui avec la distance minimale.

</div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Métriques de distance</span>

1. Définir une fonction de distance qui compare deux descripteurs

<table class="data" style="margin-top:1.5em;width:90%">
<tr><th>Mesure de similarité</th><th>Formule</th></tr>
<tr><td>Norme $L_1$ (SAD)</td><td>$d(f_a,f_b)=\sum\left\vert f_a-f_b\right\vert$</td></tr>
<tr><td>Norme $L_2$ (SSD)</td><td>$d(f_a,f_b)=\sum\left( f_a-f_b\right)^2$</td></tr>
<tr><td>Distance de Hamming</td><td>$d(f_a,f_b)=\sum \mathrm{XOR}(f_a,f_b)$</td></tr>
</table>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Métriques de distance</span>

Comment définir la différence entre deux descripteurs $f_1$ et $f_2$ ?

- Approche simple : Norme $L_2 = \|f_1-f_2\|$
- peut donner de petites distances pour les appariements ambigus (incorrects)

<img src="/figures/Features_matching.png" class="fig" style="width:100%;margin-top:1em" />

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Métriques de distance</span>

Comment définir la différence entre deux descripteurs $f_1$ et $f_2$ ?

<div class="small">

- Meilleure approche : distance relative $= \|f_1-f_2\|/\|f_1-f'_2\|$
- $f_2$ est la meilleure correspondance SSD pour $f_1$ dans $I_2$.
- $f'_2$ est la 2<sup>ième</sup> meilleure correspondance SSD pour $f_1$ dans $I_2$.
- donne des valeurs élevées pour les appariements ambigus.

</div>

<img src="/figures/Features_matching2.png" class="fig" style="width:100%;margin-top:.5em" />

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthodes</span>

<div class="small">

La correspondance des points d'intérêt consiste à trouver les points d'intérêt correspondants entre différentes images en comparant leurs descripteurs. L'objectif est d'identifier les paires de points d'intérêt qui représentent le même point physique dans la scène.

</div>

<table class="data tiny" style="margin-top:1em;width:100%">
<tr><th>Méthode « Brute Force »</th><th>Méthode « K-NN »</th><th>Méthode « RANSAC »</th></tr>
<tr>
<td style="vertical-align:top;text-align:left">La correspondance force brute est simple.<br><br>Elle prend le descripteur d'un point d'intérêt du premier ensemble et le compare à tous les descripteurs du deuxième ensemble à l'aide d'un calcul de distance. Le descripteur le plus proche est alors renvoyé.</td>
<td style="vertical-align:top;text-align:left">La correspondance KNN trouve les $k$ descripteurs les plus proches pour chaque point d'intérêt en fonction d'une mesure de distance.</td>
<td style="vertical-align:top;text-align:left">RANSAC est une méthode itérative utilisée pour estimer les paramètres d'un modèle mathématique à partir d'un ensemble de données observées contenant des valeurs aberrantes.<br><br>Dans la correspondance des descripteurs, RANSAC est utilisé pour trouver un ensemble robuste de correspondances en sélectionnant de manière répétée des sous-ensembles aléatoires de correspondances et en calculant une transformation qui aligne les images. La transformation présentant le plus grand nombre de valeurs conformes est choisie.</td>
</tr>
</table>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Exemple</span>

<img src="/figures/Matching_Example_1.png" class="fig" style="width:100%" />

<div style="text-align:center">58 appariements (seuil fixé par le score de ratio)</div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Exemple</span>

<img src="/figures/Matching_Example_2.png" class="fig" style="width:100%" />

<div style="text-align:center">51 appariements (seuil fixé par le score de ratio)</div>

<SlideCredit>Noah Snavely</SlideCredit>

---
clicks: 1
---

# Appariement de descripteurs d'intérêts<br><span class="sub">Évaluation des résultats</span>

<div style="text-align:center">Comment peut-on mesurer les performances des méthodes d'appariement des descripteurs ?</div>

<Steps :srcs="['/tikz/p08_1.svg','/tikz/p08_2.svg']" width="80%" />

<div v-click class="small">

Le seuil de distance affecte les performances :

- Vrais positifs = nombre de correspondances détectées qui sont correctes.
  - Supposons que nous voulions maximiser ces derniers, comment choisir le seuil ?
- Faux positifs = nombre de correspondances détectées qui sont incorrectes.
  - Supposons que nous voulions minimiser ces derniers, comment choisir le seuil ?

</div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Évaluation des résultats</span>

<div style="text-align:center">Comment peut-on mesurer les performances des méthodes d'appariement des descripteurs ?</div>

<img src="/tikz/p09_1.svg" class="fig" style="width:100%;margin-top:1em" />

<SlideCredit>Noah Snavely</SlideCredit>

---
clicks: 1
---

# Appariement de descripteurs d'intérêts<br><span class="sub">Gestion des « outliers »</span>

<div class="small" style="text-align:center">Comment gérer cet appariement aberrant (entouré en rouge) ?</div>

<img src="/figures/Inliers_Outliers.png" class="fig" style="width:55%" />

<div v-click class="small">

Plusieurs méthodes existent :

- Test de recoupement *(Crosscheck test)* : choisissez des descripteurs ($f_a$, $f_b$) tels que :
  - $f_b$ soit le meilleur appariement pour $f_a$ dans $I_b$
  - $f_a$ soit le meilleur appariement pour $f_b$ dans $I_a$
- **Méthode RANSAC**

</div>

<SlideCredit>Noah Snavely</SlideCredit>

---
clicks: 2
---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC</span>

- Considérons le problème de régression linéaire suivant :

<Steps :srcs="['/tikz/p10_1.svg','/tikz/p10_2.svg']" width="75%" />

<div v-click="2">

- Comment corriger cela ?

</div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC</span>

**Nous avons besoin d'une meilleure fonction de coût...**

- <span class="small">Des idées ?</span>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC</span>

**Un constat**

<div class="small">

- Il n'est pas possible de vérifier toutes les combinaisons de caractéristiques en ajustant un modèle à chaque sous-ensemble possible. Par exemple, l'ajustement naïf de la ligne que nous avons vu précédemment est $\mathcal{O}(N^2)$.
- Le vote est une technique générale qui consiste à laisser les caractéristiques voter pour tous les modèles qui sont compatibles avec elles.
  - Parcourir les caractéristiques, voter pour les paramètres du modèle.
  - Rechercher les paramètres du modèle qui reçoivent beaucoup de votes.
- Les caractéristiques de bruit et d'encombrement voteront également, mais leurs votes devraient généralement être incohérents avec la majorité des « bonnes » caractéristiques.
- Il n'y a pas de problème si certaines caractéristiques ne sont pas observées, car le modèle peut contenir plusieurs fragments.

</div>

<SlideCredit>Noah Snavely, Kristen Grauman</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC</span>

**Une idée**

<div class="small">

- Étant donné une ligne hypothétique
- Comptez le nombre de points qui « concordent » avec la ligne.
  - « Concordance » = à une faible distance de la ligne.
  - C'est-à-dire les points « inliers » à cette ligne.
- Pour toutes les lignes possibles, sélectionnez celle qui présente le plus grand nombre de points « inliers ».

</div>

<span class="red">RAN</span>dom <span class="red">SA</span>mple <span class="red">C</span>onsensus [Fis81]

<div class="small">

- Contrairement aux moindres carrés, il n'existe pas de solution explicite
- Émettre des hypothèses et les tester
  - Essayer plusieurs lignes, garder la meilleure
  - Quelles lignes ?

</div>

<SlideCredit>Noah Snavely, Kristen Grauman</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC : algorithme</span>

**Boucle RANSAC** [Fis81]

<div class="small" style="margin-top:1em">

<u>Répéter pour $N$ itérations :</u>

1. Sélectionner aléatoirement un groupe de points de départ sur lequel effectuer une estimation du modèle
2. Calculez les paramètres du modèle à partir du groupe de points de départ
3. Trouvez les points intérieurs à ce modèle
4. Si le nombre de points intérieurs est suffisamment important, recalculez l'estimation du modèle par la méthode des moindres carrés sur tous les points intérieurs
5. Conservez le modèle avec le plus grand nombre de points intérieurs

</div>

<SlideCredit>Kristen Grauman</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC : exemple</span>

**Comptage de points « inliers »**

<img src="/figures/RANSAC_3In.png" class="fig" style="width:50%" />

<div style="text-align:center">Inliers : 3</div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC : exemple</span>

**Comptage de points « inliers »**

<img src="/figures/RANSAC_20In.png" class="fig" style="width:50%" />

<div style="text-align:center">Inliers : 20</div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC : hyperparamètres</span>

**Combien d'itérations $N$ ?**

<div class="small">

- Combien d'itérations sont nécessaires ?
  - Supposons que $e$ soit la fraction des points intérieurs (points provenant de la ligne).
  - $n$ points nécessaires pour définir l'hypothèse (2 pour les lignes)
  - $k$ échantillons choisis.
- Probabilité qu'un seul échantillon de $n$ points soit correct : $e^n$
- Probabilité qu'un seul échantillon de $n$ points échoue : $1 - e^n$
- Probabilité que tous les $k$ échantillons échouent : $(1 - e^n)^k$
- Probabilité qu'au moins un des $k$ échantillons soit correct : $1 -(1 - e^n)^k$

</div>

<SlideCredit>David Lowe, Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC : hyperparamètres</span>

**Combien d'itérations $N$ ?** <span class="small">Nous voulons la bonne réponse avec une probabilité $p$</span>

$$N\geq \frac{\log(1-p)}{\log\left(1-(1-e)^n\right)}$$

<div class="row" style="align-items:flex-start">
<div>

<table class="data tiny">
<tr><th rowspan="2">n</th><th colspan="7">Proportion d'outliers $e$</th></tr>
<tr><th>5%</th><th>10%</th><th>20%</th><th>25%</th><th>30%</th><th>40%</th><th>50%</th></tr>
<tr><td><b>2</b></td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td><td>11</td><td>17</td></tr>
<tr><td><b>3</b></td><td>3</td><td>4</td><td>7</td><td>9</td><td>11</td><td>19</td><td>35</td></tr>
<tr><td><b>4</b></td><td>3</td><td>5</td><td>9</td><td>13</td><td>17</td><td>34</td><td>72</td></tr>
<tr><td><b>5</b></td><td>4</td><td>6</td><td>12</td><td>17</td><td>26</td><td>57</td><td>146</td></tr>
<tr><td><b>6</b></td><td>4</td><td>7</td><td>16</td><td>24</td><td>37</td><td>97</td><td>293</td></tr>
<tr><td><b>7</b></td><td>4</td><td>8</td><td>20</td><td>33</td><td>54</td><td>163</td><td>588</td></tr>
<tr><td><b>8</b></td><td>5</td><td>9</td><td>26</td><td>44</td><td>78</td><td>272</td><td>1177</td></tr>
<tr><td colspan="8">$p=0.99$</td></tr>
</table>

</div>
<div style="text-align:center">

<img src="/tikz/p11_1.svg" style="width:90%" />

<span class="tiny">Source : M. Pollefeys</span>

</div>
</div>

<SlideCredit>David Lowe, Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC : taille de $n$</span>

**Quelle taille pour $n$ ?**

- <span class="small">Pour l'alignement, cela dépend du modèle de mouvement.</span>
  - <span class="small">Ici, chaque échantillon est une correspondance (paire de points correspondants).</span>

<img src="/figures/Transormations_DOF.png" class="fig" style="width:60%;margin-top:1em" />

<SlideCredit>Noah Snavely</SlideCredit>

---

# Appariement de descripteurs d'intérêts<br><span class="sub">Méthode RANSAC : avantages et inconvénients</span>

<div class="small">

- Avantages :
  - Simple et général
  - Applicable à de nombreux problèmes différents
  - Fonctionne souvent bien dans la pratique
- Inconvénients :
  - Paramètres à régler
  - Nécessite parfois trop d'itérations
  - Peut échouer pour des ratios d'inliers extrêmement faibles
  - Nous pouvons souvent faire mieux que l'échantillonnage par force brute
- *Une stratégie de vote, la transformée de Hough, peut gérer un pourcentage élevé de valeurs outliers.*

</div>

<SlideCredit>Noah Snavely</SlideCredit>

---

# Take-Home Message

<div class="row" style="align-items:flex-start">
<div class="small" style="flex:0 0 60%">

- **Détection des points clés : reproductible, fiable et distinctif**
  - Coins, taches, zones stables
  - Harris, DoG

<br>

- **Descripteurs : invariant et sélectif**
  - histogrammes spatiaux d'orientation
  - SIFT et ses variantes sont généralement efficaces pour l'assemblage et la reconnaissance
  - Mais il n'est pas nécessaire de s'en tenir à un seul

</div>
<div style="flex:0 0 38%">
  <img src="/figures/Blob_tag.png" style="width:80%;margin-bottom:1em" />
  <img src="/figures/SIFT_orientation.png" style="width:100%" />
</div>
</div>

---

# Take-Home Message

**RANSAC – algorithme d'ajustement de modèle**

- <span class="small">Répéter n fois :</span>

<div class="row" style="align-items:flex-start;text-align:center">
  <div><img src="/figures/Ransac_Step1.png" style="width:70%" /><div class="tiny">1- Échantillonner et formuler une hypothèse.</div></div>
  <div><img src="/figures/Ransac_Step2.png" style="width:70%" /><div class="tiny">2- Trouver le nombre d'éléments « inliers ».</div></div>
  <div><img src="/figures/Ransac_Step3.png" style="width:70%" /><div class="tiny">3- Si max_inliers, enregistrer le modèle.</div></div>
</div>

- <span class="small">Recalculer le modèle sur les éléments internes.</span>

<img src="/figures/Ransac_Step4.png" class="fig" style="width:25%" />

---
clicks: 4
---

# Géométrie épipolaire<br><span class="sub">Définitions & principe</span>

<Steps :srcs="['/tikz/p12_1.svg','/tikz/p12_2.svg','/tikz/p12_3.svg','/tikz/p12_4.svg','/tikz/p12_5.svg']" width="90%" />

---

# Géométrie épipolaire<br><span class="sub">Exemple : lignes épipolaires</span>

<img src="/figures/Lignes_Epipolaire.png" class="fig" style="width:80%;margin-top:1em" />

<SlideCredit kind="image">Silvio Savarese</SlideCredit>

---

# Géométrie épipolaire<br><span class="sub">Exemple : plans image parallèles</span>

<img src="/tikz/p13_1.svg" class="fig" style="width:80%" />

- La ligne de base coupe le plan image à l'infini.
- Les épipôles sont à l'infini.
- Les lignes épipolaires sont parallèles à l'axe $u_{g|d}$.

<SlideCredit>Silvio Savarese</SlideCredit>

---

# Géométrie épipolaire<br><span class="sub">Contrainte épipolaire</span>

<div class="row">
  <img src="/figures/EpipolarCstraint_L.png" />
  <img src="/figures/EpipolarCstraint_R.png" />
</div>

<div class="small">

- Deux vues du même objet
- Supposons que je connaisse les positions et les matrices des caméras.
- Étant donné un point sur l'image de gauche, comment puis-je trouver le point correspondant sur l'image de droite ?

</div>

<SlideCredit>Silvio Savarese</SlideCredit>

---

# Géométrie épipolaire<br><span class="sub">Contrainte épipolaire</span>

<img src="/figures/Epipolar_CStr_Schema.png" class="fig" style="width:100%;margin-top:1em" />

<SlideCredit>Silvio Savarese</SlideCredit>

---

# Géométrie épipolaire<br><span class="sub">Contrainte épipolaire</span>

<div class="row">
  <img src="/figures/EpipolarCstraint_Lbis.png" />
  <img src="/figures/EpipolarCstraint_Rbis.png" />
</div>

<SlideCredit>Silvio Savarese</SlideCredit>

---

# Géométrie épipolaire<br><span class="sub">Contrainte épipolaire</span>

<img src="/tikz/p14_1.svg" class="fig" style="width:80%" />

<div class="small">

- Les correspondances potentielles pour $x_g$ doivent se trouver sur la ligne épipolaire correspondante $\ell_d$.
- Les correspondances potentielles pour $x_d$ doivent se trouver sur la ligne épipolaire correspondante $\ell_g$.

</div>

<SlideCredit>Fei-Fei Li</SlideCredit>

---
clicks: 1
---

# Géométrie épipolaire en équations

<Steps :srcs="['/tikz/p15_1.svg','/tikz/p15_2.svg']" width="100%" />

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Matrice anti-symétrique et produit vectoriel

- Définition
  - Soient $a=(a_1,a_2,a_3)^t$ et $b=(b_1,b_2,b_3)^t$
  - Alors la matrice anti-symétrique générée à partir du vecteur $a$, notée $[a]_\times$, est définie par l'égalité suivante :

$$a\times b = [a]_\times b$$

$$[a]_\times=\begin{bmatrix} 0 & -a_3 & a_2\\ a_3 & 0 & -a_1\\ -a_2 & a_1 & 0 \end{bmatrix}$$

- Propriétés <span class="tiny"><i>(Tordues, mais utiles pour la suite)</i></span>
  - Pour toute matrice non singulière $M$ : $[Ma]_\times=M^{-t}[a]_\times M^{-1}$
  - Pour tout vecteur $a$ : $[a]_\times[a]_\times = \|a\|^2I-aa^t$

<SlideCredit>Guy Le Besnerais</SlideCredit>

---
clicks: 1
---

# Géométrie épipolaire<br><span class="sub">Matrice fondamentale</span>

<Steps :srcs="['/tikz/p16_1.svg','/tikz/p16_2.svg']" width="100%" />

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Géométrie épipolaire<br><span class="sub">Faisceaux épipolaires et matrice fondamentale</span>

<img src="/tikz/p17_1.svg" class="fig" style="width:90%" />

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Géométrie épipolaire<br><span class="sub">Propriétés de la matrice fondamentale</span>

<div class="small">

- $F$ ne dépend que des matrices de projection ($K_g, K_d, R\text{ et }T$)
- Si $x_g$ et $x_d$ sont images d'un même point 3D, alors : $x_d^{t}\,F\,x_g=0$
- $F$ est de rang 2 et possède 7 degrés de liberté
- Règle de transposition
  - Si $F$ est la matrice fondamentale pour la paire de caméras ($C_g, C_d$), alors $F^{t}$ est la matrice fondamentale pour la paire de caméras ($C_d, C_g$).
- Lignes épipolaires
  - $\ell_g=F^{t}\,x_d$
  - $\ell_d=F\,x_g$
- Épipôles
  - $F\,e_g=0$
  - $F^{t}\,e_d=0$

</div>

<SlideCredit>Guy Le Besnerais</SlideCredit>

---
clicks: 1
---

# Rectification et « miracle stéréo »

<div class="row" style="align-items:flex-start">
<div class="small" style="flex:0 0 40%">

- Transformation des images pour se ramener au cas rectifié

<br><br>

<div v-click>

- Il s'agit de deux rotations appliquées aux deux caméras autour de leur centre optique
  - Donc deux homographies appliquées aux deux images

</div>

</div>
<div style="flex:0 0 58%">
<Steps :srcs="['/figures/Rectif_Stereo_1.png','/figures/Rectif_Stereo_2.png']" />
</div>
</div>

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Rectification et « miracle stéréo »<br><span class="sub">Exemple de rectification</span>

<div class="row">
  <img src="/figures/Rectification_Ex1_Left.png" />
  <img src="/figures/Rectification_Ex1_Right.png" />
</div>

<div class="tiny red" style="margin-top:1em">Fusiello, Andrea, and Luca Irsara. « Quasi-euclidean uncalibrated epipolar rectification. » Pattern Recognition, 2008. ICPR 2008.</div>

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Rectification et « miracle stéréo »<br><span class="sub">Exemple de rectification</span>

<img src="/figures/Rectification_Ex2.png" class="fig" style="width:100%" />

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Rectification et « miracle stéréo »<br><span class="sub">« Miracle stéréo »</span>

<div class="small">

Avec deux images quelconques non calibrées dans lesquelles on a trouvé des points homologues, on peut :

1. Identifier la géométrie épipolaire
   - Et disposer d'une contrainte d'appariement pour les points permettant de faire de l'estimation robuste
2. Rectifier les images
   - Et faciliter encore plus l'appariement : recherche sur la même ligne
3. Estimer les disparités associées à chaque point de la scène
4. Estimer les matrices de projection et reconstruire la scène à une transformation près

</div>

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Configuration rectifiée (TD)

<div class="small">

- On considère une *configuration stéréoscopique rectifiée*. Pour simplifier, on va s'intéresser à des caméras constituées d'une ligne

</div>

<div class="row" style="align-items:flex-start">
<div class="small" style="flex:0 0 40%">

- Donner la formule donnant $Z$ en fonction de $B$ et des coordonnées image $x$ et $x'$
- On suppose qu'on reconstruit une scène globalement située à une distance $H$ des caméras. On suppose que l'appariement des points est imparfait et conduit à une erreur $dx$. Quel facteur gouverne le premier ordre de l'erreur en $Z$ ?
- Au final quelle est l'évolution de l'incertitude en $Z$ quand $Z$ augmente ?

</div>
<img src="/figures/Stereo_Depth.png" style="flex:0 0 58%" />
</div>

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Conclusion

<div class="small">

- La géométrie multivue est un sujet bien maîtrisé aujourd'hui avec des algorithmes efficaces pour la plupart des situations
  - Cadre calibré, non calibré, banc stéréo etc.
  - La plupart de ces méthodes sont présentées dans la référence
- Ces méthodes permettent de déduire un maximum d'information sur la scène observée et les poses des caméras
  - Nombreuses approches publiées pour déduire des informations euclidiennes sur la scène à partir d'informations ajoutées par l'utilisateur

</div>

---

# TP : Odométrie par stéréovision

**Principe :** Le robot embarque un système stéréo calibré et rectifié

1. À un instant donné, il fait une reconstruction 3D de points extraits dans l'environnement
2. Il suit ces points dans une image à l'instant suivant
3. Il calcule sa pose par rapport au modèle 3D construit en 1

<img src="/figures/Principe_Odometrie.png" class="fig" style="width:60%;margin-top:1em" />

<SlideCredit>Guy Le Besnerais</SlideCredit>

---

# Bibliographie

<div class="tiny" style="line-height:1.5">

- **[Bea78]** P. Beaudet. *Rotationally invariant image operators*. Proc. 4th Int. Joint Conference on Pattern Recognition, 579–583, 1978.
- **[Fis81]** M. A. Fischler, R. C. Bolles. *Random sample consensus: a paradigm for model fitting with applications to image analysis and automated cartography*. Commun. ACM 24(6), 381–395, 1981.
- **[Har88]** C. Harris, M. Stephens. *A combined edge and corner detector*. Proc. of Alvey Vision Conference, 147–151, 1988.
- **[HZ04]** R. I. Hartley, A. Zisserman. *Multiple View Geometry in Computer Vision*, 2nd ed., Cambridge University Press, 2004.
- **[Kad01]** T. Kadir, M. Brady. *An affine invariant salient region detector*. Proc. of 8th ICCV, 2001.
- **[Lin98]** T. Lindeberg. *Feature detection with automatic scale selection*. IJCV 30(2), 79–116, 1998.
- **[Low99]** D. G. Lowe. *Object recognition from local scale-invariant features*. ICCV, 1150–1157, 1999.
- **[Low04]** D. G. Lowe. *Distinctive image features from scale-invariant keypoints*. IJCV 60(2), 91–110, 2004.
- **[Mat02]** J. Matas, O. Chum, M. Urban, T. Pajdla. *Robust wide baseline stereo from maximally stable extremal regions*. BMVC, 384–393, 2002.
- **[Mik01]** K. Mikolajczyk, C. Schmid. *Indexing based on scale invariant interest points*. Proc. of 8th ICCV, 525–531, 2001.
- **[Mik04]** K. Mikolajczyk, C. Schmid. *Scale and affine invariant interest point detectors*. IJCV 60(1), 63–86, 2004.
- **[Rub11]** E. Rublee, V. Rabaud, K. Konolige, G. Bradski. *ORB: an efficient alternative to SIFT or SURF*. ICCV, 2564–2571, 2011.
- **[Sze22]** R. Szeliski. *Computer Vision: Algorithms and Applications*, 2nd ed., Springer, 2022. <a href="https://szeliski.org/Book/" target="_blank">szeliski.org/Book</a>
- **[Tuy04]** T. Tuytelaars, L. Van Gool. *Matching widely separated views based on affine invariant regions*. IJCV 59(1), 61–85, 2004.
- **[Gra09]** K. Grauman. *Local features: detection and description*, 2009. <a href="https://www.cs.utexas.edu/~grauman/courses/fall2009/papers/local_features_synthesis_draft.pdf" target="_blank">pdf</a>
- **[Li14]** F.-F. Li. *Finding features*, Stanford, 2014. <a href="http://vision.stanford.edu/teaching/cs131_fall1415/lectures/Lecture6_Detectors_Harris_cs131.pdf" target="_blank">pdf</a>
- **[Li11]** F.-F. Li. *Epipolar geometry*, Stanford, 2011. <a href="http://vision.stanford.edu/teaching/cs231a_autumn1213_internal/lecture/lecture9_epipolar_geometry_cs231a.pdf" target="_blank">pdf</a>
- **[Tim24]** M. Timothy. *What is feature matching?*, 2024. <a href="https://blog.roboflow.com/what-is-feature-matching/" target="_blank">blog.roboflow.com</a>

</div>
