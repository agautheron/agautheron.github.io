---
theme: default
title: "Signaux aléatoires - Introduction"
routerMode: hash
aspectRatio: 4/3
canvasWidth: 1000
download: false
colorSchema: light
transition: none
layout: cpe-title
defaults:
  layout: cpe
---

<div class="ab" style="left:100px;top:394px;width:774px;height:198px;padding:10px 14px;"><div style="font-size:35px;font-weight:bold;color:#463F5F;line-height:1.2">Traitement des Signaux Aléatoires</div><div style="font-size:26px;color:#0BBBEF;margin-top:6px">Introduction</div><div style="font-size:22px;color:#0BBBEF">S7  ·  theyear  - advanceyear by 1 theyear</div><div style="font-size:20px;color:#0BBBEF;text-align:right;margin-top:14px">Arthur Gautheron, Marion Foare</div></div>

---
title: "Introduction"
layout: cpe-section
---

# Introduction

---
title: "Qu'est-ce qu'un signal ?"
layout: cpe-section
---

# Qu'est-ce qu'un signal ?

---
title: "page 4"
layout: cpe-page
---

<img :src="`pages/p004.png`" class="fullpage">

---
title: "page 5"
layout: cpe-page
---

<img :src="`pages/p005.png`" class="fullpage">

---
title: "Classification morphologique"
layout: cpe-section
---

# Classification morphologique

---
title: "page 7"
layout: cpe-page
---

<img :src="`pages/p007.png`" class="fullpage">

---
title: "Classification énergétique"
layout: cpe-section
---

# Classification énergétique

---
title: "page 9"
layout: cpe-page
---

<img :src="`pages/p009.png`" class="fullpage">

---
title: "page 10"
layout: cpe-page
---

<img :src="`pages/p010.png`" class="fullpage">

---
title: "page 11"
layout: cpe-page
---

<img :src="`pages/p011.png`" class="fullpage">

---
title: "page 12"
layout: cpe-page
---

<img :src="`pages/p012.png`" class="fullpage">

---
title: "page 13"
layout: cpe-page
---

<img :src="`pages/p013.png`" class="fullpage">

---
title: "Classification phénoménologique"
layout: cpe-section
---

# Classification phénoménologique

---
title: "page 15"
layout: cpe-page
---

<img :src="`pages/p015.png`" class="fullpage">

---
title: "page 16"
layout: cpe-page
---

<img :src="`pages/p016.png`" class="fullpage">

---
title: "page 17"
layout: cpe-page
---

<img :src="`pages/p017.png`" class="fullpage">

---
title: "page 18"
layout: cpe-page
---

<img :src="`pages/p018.png`" class="fullpage">

---
title: "page 19"
layout: cpe-page
---

<img :src="`pages/p019.png`" class="fullpage">

---
title: "page 20"
layout: cpe-page
---

<img :src="`pages/p020.png`" class="fullpage">

---
title: "page 21"
layout: cpe-page
---

<img :src="`pages/p021.png`" class="fullpage">

---
title: "page 22"
layout: cpe-page
---

<img :src="`pages/p022.png`" class="fullpage">

---
title: "page 23"
layout: cpe-page
---

<img :src="`pages/p023.png`" class="fullpage">

---
title: "page 24"
layout: cpe-page
---

<img :src="`pages/p024.png`" class="fullpage">

---
title: "Objectifs du module"
layout: cpe-section
---

# Objectifs du module

---
title: "page 26"
layout: cpe-page
---

<img :src="`pages/p026.png`" class="fullpage">

---
title: "Origines physiques du bruit"
layout: cpe-section
---

# Origines physiques du bruit

---
title: "page 28"
layout: cpe-page
---

<img :src="`pages/p028.png`" class="fullpage">

---
title: "Bruit Thermique"
layout: cpe-section
---

# Bruit Thermique

---
title: "page 30"
layout: cpe-page
---

<img :src="`pages/p030.png`" class="fullpage">

---
title: "page 31"
layout: cpe-page
---

<img :src="`pages/p031.png`" class="fullpage">

---
title: "page 32"
layout: cpe-page
---

<img :src="`pages/p032.png`" class="fullpage">

---
title: "page 33"
layout: cpe-page
---

<img :src="`pages/p033.png`" class="fullpage">

---
title: "page 34"
layout: cpe-page
---

<img :src="`pages/p034.png`" class="fullpage">

---
title: "page 35"
layout: cpe-page
---

<img :src="`pages/p035.png`" class="fullpage">

---
title: "Bruit de Grenaille"
layout: cpe-section
---

# Bruit de Grenaille

---
title: "page 37"
layout: cpe-page
---

<img :src="`pages/p037.png`" class="fullpage">

---
title: "page 38"
layout: cpe-page
---

<img :src="`pages/p038.png`" class="fullpage">

---
title: "Bruits non-fondamentaux"
layout: cpe-section
---

# Bruits non-fondamentaux

---
title: "Bruits non-fondamentaux"
layout: cpe
---

<h1 class="ftitle">Bruits non-fondamentaux</h1>

<div class="box box-definition">

<div class="box-title">Bruits non-fondamentaux</div>

Il existe aussi différents bruits peu connus dont les interprétations prêtent à controverse.
		

  - Bruit de scintillation
  - Bruit en créneaux *(non traité dans ce cours)*
  - Bruit d'avalanche *(non traité dans ce cours)*
  - ...

</div>

---
title: "Bruit de Scintillation"
layout: cpe
---

<h1 class="ftitle">Bruit de Scintillation</h1>

\fontsize{8pt}{10pt}\selectfont
			

- **Origine du bruit**

			Le bruit de scintillation est toujours présent dans les composants actifs et dans certains composants passifs. *Il est également appelé bruit de scintillement, bruit de papillotement, bruit de basse fréquence ou bruit de flicker.*<br>
			
			Il est principalement causé par des impuretés ou défauts présents dans le matériau semi-conducteur qui capturent ou libèrent aléatoirement des électrons dans le système. Les semi-conducteurs de petite surface (par exemple les tous petits pixels) sont plus sensibles à ce bruit que les plus gros.<br>
			
			Il est lié au passage d’un courant (pas de courant => pas de bruit de scintillation)!
			
			
			

<div class="box box-block">

<div class="box-title">comments</div>

\color{red}
				*L'amplitude du signal de départ (grandeur continue) doit être convertie en une valeur numérique qui est souvent codée avec moins de chiffres que la gamme de valeurs prises par l'amplitude du signal. Il s’opère une sorte d’arrondi. <br>
					C’est un peu comme payer ses courses avec uniquement des pièces de 1€ alors que les prix sont donnés en centimes.*

</div>

			

- **Méthode de correction**

			{On corrige le bruit de scintillation en intégrant un grand nombre de poses, et dans une moindre mesure, avec les darks.}

---
title: "page 42"
layout: cpe-page
---

<img :src="`pages/p042.png`" class="fullpage">

---
title: "Outils mathématiques : rappels de probabilités continues"
layout: cpe-section
---

# Outils mathématiques : rappels de probabilités continues

---
title: "Variable aléatoire continue "
layout: cpe-section
---

# Variable aléatoire continue 

---
title: "page 45"
layout: cpe-page
---

<img :src="`pages/p045.png`" class="fullpage">

---
title: "Densité de probabilité"
layout: cpe-section
---

# Densité de probabilité

---
title: "page 47"
layout: cpe-page
---

<img :src="`pages/p047.png`" class="fullpage">

---
title: "Densité de probabilité"
layout: cpe
---

<h1 class="ftitle">Densité de probabilité</h1>

<div class="box box-block">

<div class="box-title">comments</div>

\color{red}
		

  - donc on doit utiliser un autre objet, la DDP
  - notation $p_X(x)$ : $X$ en indice la VA, et $x$ la variable qui pourra prendre toutes les valeurs possibles de la VA

</div>

	
	
	
	

<div class="box box-definition">

<div class="box-title">Densité de Probabilité (DDP) </div>

La **Densité de Probabilité (DDP)** d'une variable aléatoire continue $X$ vérifie les conditions suivantes : 
		

  - $\forall x \in \R,\ \pdf(x) \geq 0$;
  - $\pdf$ est continue (sauf éventuellement en un nombre fini de points);
  - $\dint_{-\infty}^{+\infty} \pdf(x) dx = 1$.

</div>

---
title: "Fonction de répartition"
layout: cpe
---

<h1 class="ftitle">Fonction de répartition</h1>

<div class="box box-block">

<div class="box-title">comments</div>

\color{red}
		

  - et on regarde la proba d'être $<$

</div>

	

<div class="box box-definition">

<div class="box-title">Fonction de répartition</div>

On définit la **fonction de répartition** $\cdf(x)$ d'une variable aléatoire $X$ en fonction des valeurs $x$ qu'elle peut prendre, i.e. : 
	<span class="dmath">$\displaystyle \begin{aligned}\cdf(x) = P(X < x) = \dint_{-\infty}^{x} \pdf(x) dx.\end{aligned}$</span>
	
	La fonction de répartition $\cdf(x)$ est alors une primitive de $\pdf(x)$.

</div>

<div class="box box-thm">

<div class="box-title">Propriétés</div>

- $\cdf(x)$ est une fonction **croissante**
  - $\cdf(-\infty) = P(X < -\infty) = 0$    et    $\cdf(+\infty) = P(X < +\infty) = 1$,
  - $P(a \leq X \leq b) = \dint_{a}^{b} p_X(x) dx = \cdf(b) - \cdf(a)$

</div>

---
title: "page 50"
layout: cpe-page
---

<img :src="`pages/p050.png`" class="fullpage">

---
title: "VA indépendantes"
layout: cpe
---

<h1 class="ftitle">VA indépendantes</h1>

<div class="box box-definition">

<div class="box-title">Variables aléatoires indépendantes</div>

On dit que deux variables aléatoires continues $X$ et $Y$ sont **indépendantes** si, pour tout couple $(a,b) \in X(\Omega) \times Y(\Omega)$, on a :
		<span class="dmath">$\displaystyle P\big( (X \leq a) \inter (Y \leq b) \big) = P(X \leq a) P(Y \leq b).$</span>

</div>

---
title: "Changement de variable"
layout: cpe-section
---

# Changement de variable

---
title: "Changement de variable"
layout: cpe
---

<h1 class="ftitle">Changement de variable</h1>

<div class="box box-thm">

<div class="box-title">Théorème de transfert</div>

Soient $X$ une variable aléatoire, et $g$ une fonction dérivable. <br>
		On pose $Y = g(X)$. Alors
		<span class="dmath">$\displaystyle \pdf[Y](y)  = \dsum_{i=1}^N \dfrac{\pdf[X](x_i)}{\vert g'(x_i) \vert},$</span>
		où les $x_i$, $i=1,...,N$ désignent les $N$ solutions de l'équation $y = g(x)$.

</div>

---
title: "Loi conjointe"
layout: cpe-section
---

# Loi conjointe

---
title: "Loi conjointe"
layout: cpe
---

<h1 class="ftitle">Loi conjointe</h1>

<div class="box box-definition">

<div class="box-title">Densité conjointe</div>

La **densité conjointe** $\pdf[X,Y](x,y)$ d’un couple de variables aléatoires $X,Y$ doit vérifier :
	

  - $\forall (x,y) \in \R^2, \qquad \pdf[X,Y](x,y) \geq 0$,
  - $\dint_{-\infty}^{+\infty} \dint_{-\infty}^{+\infty} \pdf[X,Y](x,y) dx dy  =1$.

</div>

<div class="box box-definition">

<div class="box-title">Fonction de répartition conjointe</div>

<span class="dmath">$\displaystyle \cdf[X,Y](a,b) := P\big( (X \leq a) \inter (Y \leq b) \big)  = \dint_{-\infty}^{a} \dint_{-\infty}^{b}  \pdf[X,Y](x,y) dx dy$</span>

</div>

<div class="box box-thm">

<div class="box-title">Thm</div>

Si $X$ et $Y$ sont indépendantes, alors $\cdf[X,Y](x,y) = \cdf[X](x) \cdf[Y](y)$.

</div>

---
title: "Caractéristiques statistiques d'une VA"
layout: cpe-section
---

# Caractéristiques statistiques d'une VA

---
title: "page 57"
layout: cpe-page
---

<img :src="`pages/p057.png`" class="fullpage">

---
title: "Variance"
layout: cpe
---

<h1 class="ftitle">Variance</h1>

<div class="box box-block">

<div class="box-title">comments</div>

\color{red}
		

  - espérance de la variable centrée au carré
  - mesure les variations de la VA autour de sa valeur moyenne

</div>

	
	

<div class="box box-definition">

<div class="box-title">Variance</div>

La **variance** correspond à l'espérance de la variable aléatoire centrée $(X - \esp{X})^2$, i.e. 
	<span class="dmath">$\displaystyle V(X) = \esp{(X - \esp{X})^2}.$</span>
	
	\good  Elle décrit l'**étalement**, la dispersion de la distribution

</div>

<div class="box box-thm">

<div class="box-title">Formule de Koenig-Huygens </div>

<span class="dmath">$\displaystyle V(X)= \esp{X^2} - \esp{X}^2$</span>

</div>

<div class="box box-thm">

<div class="box-title">Propriétés</div>

Soient $a,b$ deux réels, et $X$ une variable aléatoire. Alors $V(aX+b) = a^2 V(X).$

</div>

---
title: "Ecart-type"
layout: cpe
---

<h1 class="ftitle">Ecart-type</h1>

<div class="box box-definition">

<div class="box-title">Écart-type</div>

L'**écart-type** de la variable aléatoire $X$ se calcule à partir de la variance, afin de retrouver une dimension homogène à celle de $X$ : <span class="dmath">$\displaystyle \sigma = \sqrt{V(X)}.$</span>

</div>

<div class="box box-thm">

<div class="box-title">Propriétés</div>

Soient $a,b$ deux réels, et $X$ une variable aléatoire. Alors <span class="dmath">$\displaystyle \sigma(aX+b) = \vert a\vert\sigma(X).$</span>

</div>

---
title: "Variable centrée réduite"
layout: cpe
---

<h1 class="ftitle">Variable centrée réduite</h1>

<div class="box box-definition">

<div class="box-title">Variable centrée réduite</div>

On dit qu’une variable aléatoire $Y$ est centrée réduite si $\esp{Y}  = 0$ et $V(Y) = 1$.
	
	Étant donnée une variable aléatoire $X$ d'espérance $\esp{X}  = \mu$ et de variance $V(X) = \sigma^2$, on a alors : 
	
	<span class="dmath">$\displaystyle \begin{aligned}\left\{\begin{aligned}
			\esp{X}  &= \mu\\
			V(X) &= \sigma^2
		\end{aligned}\right.
		\qquad
		\begin{aligned}
			\overset{Y = \frac{X-\mu}{\sigma}}{\longrightarrow}\\
			\underset{X = \sigma Y + \mu}{\longleftarrow}
		\end{aligned} 
		\qquad
		\left\{\begin{aligned}
			\esp{Y}  &= 0\\
			V(Y) &= 1
		\end{aligned}\right.\end{aligned}$</span>

</div>

\good Cette opération **ne modifie par l'allure générale de la densité**

---
title: "page 61"
layout: cpe-page
---

<img :src="`pages/p061.png`" class="fullpage">

---
title: "page 62"
layout: cpe-page
---

<img :src="`pages/p062.png`" class="fullpage">

---
title: "page 63"
layout: cpe-page
---

<img :src="`pages/p063.png`" class="fullpage">

---
title: "Lois usuelles"
layout: cpe-section
---

# Lois usuelles

---
title: "page 65"
layout: cpe-page
---

<img :src="`pages/p065.png`" class="fullpage">

---
title: "Processus Gaussien"
layout: cpe
---

<h1 class="ftitle">Processus Gaussien</h1>

<div class="box box-thm">

<div class="box-title">Théorème Central Limite</div>

Soient $X_1, ... ,X_N$, $N$ VA **indépendantes** et identiquement distribuées\footnote{i.e. elles suivent toutes la même loi, d'espérance $\mu$ et d'écart-type $\sigma$.}. 
	
	
	Pour $N$ suffisamment grand, les densités de $S_N = \dsum_{n=1}^N X_N$ et $M_N = \dfrac{S_N}{N}$ tendent vers une loi normale : 
	<span class="dmath">$\displaystyle S_N \sim \mc{N}(N\mu, \sigma \sqrt{N})  \quad \text{et} \quad M_N \sim \mc{N}\left(\mu, \dfrac{\sigma}{\sqrt{N}} \right).$</span>

</div>

›  permet de modéliser des phénomènes aléatoires résultant de la superposition de très nombreux phénomènes aléatoires individuels indépendants

---
title: "page 67"
layout: cpe-page
---

<img :src="`pages/p067.png`" class="fullpage">

---
title: "Take-home message"
layout: cpe-section
---

# Take-home message

---
title: "page 69"
layout: cpe-page
---

<img :src="`pages/p069.png`" class="fullpage">

---
title: "Sources"
layout: cpe-section
---

# Sources

---
title: "page 71"
layout: cpe-page
---

<img :src="`pages/p071.png`" class="fullpage">
