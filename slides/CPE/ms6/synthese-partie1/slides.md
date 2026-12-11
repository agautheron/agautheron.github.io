---
theme: default
title: "Synthèse de filtres numériques - Partie 1"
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

<div class="ab" style="left:100px;top:394px;width:774px;height:198px;padding:10px 14px;"><div style="font-size:35px;font-weight:bold;color:#463F5F;line-height:1.2">Synthèse de filtres numériques</div><div style="font-size:26px;color:#0BBBEF;margin-top:6px">Partie 1</div><div style="font-size:22px;color:#0BBBEF">4PSM - S8  ·  2024 - 2025</div><div style="font-size:20px;color:#0BBBEF;text-align:right;margin-top:14px">Arthur Gautheron</div></div>

---
title: "Rappels"
layout: cpe-section
---

# Rappels

---
title: "Rappels Généraux"
layout: cpe-section
---

# Rappels Généraux

---
title: "Rappels - Filtrage numérique versus analogique"
layout: cpe
---

<h1 class="ftitle">Rappels - Filtrage numérique versus analogique</h1>

<div class="box box-block">

<div class="box-title">Filtrer = modifier le contenu d'un signal</div>

- Le filtrage numérique s'applique (pour l'entrée et la sortie) à des séquences numériques
  - Implémentation logicielle (algorithme) ou matérielle (circuits électroniques numériques)

</div>

	

<div class="box box-block">

<div class="box-title">Les avantages du numérique</div>

- Précision, fiabilité
  - Stabilité
  - Adaptabilité et facilité de commande

</div>

---
title: "page 5"
layout: cpe-page
---

<img :src="`pages/p005.png`" class="fullpage">

---
title: "page 6"
layout: cpe-page
---

<img :src="`pages/p006.png`" class="fullpage">

---
title: "page 7"
layout: cpe-page
---

<img :src="`pages/p007.png`" class="fullpage">

---
title: "Caractéristiques d'un filtre"
layout: cpe-section
---

# Caractéristiques d'un filtre

---
title: "Rappels - La réponse impulsionnelle"
layout: cpe
---

<h1 class="ftitle">Rappels - La réponse impulsionnelle</h1>

<div class="box box-block">

<div class="box-title">Caractéristiques</div>

- La Réponse Impulsionnelle permet de calculer la séquence de sortie par convolution : 
    			<span class="dmath">$\displaystyle y[k] = (x\ast h)[k]$</span>
  - Calcul possible que dans le cas de filtres RIF
  - Caractérise la causalité
  - Caractérise la stabilité (Filtre stable $\leftrightarrow \sum_{k=-\infty}^{\infty}\vert h[k] \vert < \infty$)

</div>

---
title: "Rappels - L'équation aux différences"
layout: cpe
---

<h1 class="ftitle">Rappels - L'équation aux différences</h1>

<span class="dmath">$\displaystyle \sum_{k=0}^{N}a_k y[n-k] = \sum_{l=0}^{M}b_l x[n-l]$</span>
	

<div class="box box-block">

<div class="box-title">Caractéristiques</div>

- Exprime la relation entrée/sortie pour le calcul de $y[n]$
  - Sous réserve de connaissance des conditions initiales et de la causalité, elle permet l'implémentation de filtres RII et RIF
  - Elle ne permet pas de caractériser la causalité

</div>

---
title: "Rappels - Fonction de transfert"
layout: cpe
---

<h1 class="ftitle">Rappels - Fonction de transfert</h1>

<div class="box box-thm">

<div class="box-title">Fonction de transfert - Définition</div>

- \ctwo{On appelle fonction de transfert d'un filtre, la transformée en $z$ de sa réponse impulsionnelle}
  - Nous avons vu que la TZ transforme un produit de convolution en produit simple des deux TZ (*cf. MS3*)
  - Il vient donc que :
    			<span class="dmath">$\displaystyle \begin{aligned}y[k]&= h[k]\ast x[k]\\
				Y(z) &= H(z)X(z)\end{aligned}$</span>

</div>

---
title: "Rappels - Fonction de transfert"
layout: cpe
---

<h1 class="ftitle">Rappels - Fonction de transfert</h1>

<div class="box box-block">

<div class="box-title">Relation avec l'équation aux différences</div>

- D'après l'équation aux différences finies, on avait :
    			<span class="dmath">$\displaystyle \sum_{k=0}^{N}a_k y[n-k] = \sum_{l=0}^{M}b_l x[n-l]$</span>
  - Étudions la TZ de cette expression

</div>

---
title: "Rappels - Fonction de transfert"
layout: cpe
---

<h1 class="ftitle">Rappels - Fonction de transfert</h1>

<div class="box box-thm">

<div class="box-title">Fonction de transfert - Expression</div>

- \ctwo{Les coefficients $a_k$ et $b_l$ qui caractérisent l'équation aux différences, permettent également de définir la fonction de transfert : }

		<span class="dmath">$\displaystyle \boxed{ H(z) = \dfrac{Y(z)}{X(z)} = \dfrac{\sum_{l=0}^M b_l z^{-l}}{\sum_{k=0}^N a_k z^{-k}}}$</span>

</div>

---
title: "Rappels - La fonction de transfert"
layout: cpe
---

<h1 class="ftitle">Rappels - La fonction de transfert</h1>

<div class="box box-calcul">

<div class="box-title">\faGears Donner l'équation aux différences correspondant à la fonction de transfert suivante :</div>

<span class="dmath">$\displaystyle H(z) = \dfrac{z+2}{z^2 - z - 1}$</span>

</div>

---
title: "Introduction"
layout: cpe-section
---

# Introduction

---
title: "page 16"
layout: cpe-page
---

<img :src="`pages/p016.png`" class="fullpage">

---
title: "Introduction"
layout: cpe
---

<h1 class="ftitle">Introduction</h1>

<div class="box box-block">

<div class="box-title">Objectifs de la synthèse</div>

- Construire le filtre à partir du profil fréquentiel désiré
  - Doit aboutir aux coefficients $a_k$ et $b_l$ intervenant dans la fonction de transfert :
    	<span class="dmath">$\displaystyle H(z) = \dfrac{\sum_{l=0}^{M}b_l z^{-l}}{\sum_{k=0}^{N}a_k z^{-k}}$</span>
  - Ainsi que dans l'équation aux différences :
    	<span class="dmath">$\displaystyle y[n] = -{\sum_{k=1}^{N}a_k y[n-k]} + \sum_{l=0}^{M}b_l x[n-l]$</span>

</div>

---
title: "Introduction"
layout: cpe
---

<h1 class="ftitle">Introduction</h1>

<div class="box box-block">

<div class="box-title">Objectifs de la synthèse</div>

- On a le choix de synthétiser des filtres RIF ou RII
  - Méthodologie de synthèse radicalement différente
  - À choisir en fonction des caractéristiques souhaitées (allure de la phase, complexité d'implémentation, sélectivité fréquentielle, …)

</div>

---
title: "Synthèse de filtres RIF à phase linéaire"
layout: cpe-section
---

# Synthèse de filtres RIF à phase linéaire

---
title: "Synthèse de filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Synthèse de filtres RIF à phase linéaire</h1>

<div class="box box-block">

<div class="box-title">Intérêt de la phase linéaire</div>

- Considérons la relation qui lie les gains complexes lors du filtrage :
    			<span class="dmath">$\displaystyle Y( f ) = X ( f )H ( f )$</span>
  - $H ( f )$ peut s'écrire en fonction de son module et de sa phase :
    			<span class="dmath">$\displaystyle H(f) = |H(f)|e^{i\Phi(f)}$</span>
    			<span class="dmath">$\displaystyle H(f) = H_r(f)e^{i\theta (f)}$</span>
    			où $H_r(f)$ est à valeurs réelles mais pas nécessairement positives

</div>

---
title: "Synthèse de filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Synthèse de filtres RIF à phase linéaire</h1>

<div class="box box-block">

<div class="box-title">Intérêt de la phase linéaire</div>

- <span class="dmath">$\displaystyle H(f) = H_r(f)e^{i\theta (f)}$</span>
  - Un filtre à phase linéaire a une phase $\theta(f)$, qui varie linéairement avec la fréquence :
    			<span class="dmath">$\displaystyle \theta(f) = 2\pi \alpha f \qquad \text{avec } \alpha \in \mathbb{R}$</span>
  - L’application du filtrage induit :
    			<span class="dmath">$\displaystyle Y( f ) = X ( f )H ( f ) = X(f)H_r(f)e^{i\theta (f)} = X_r(f)e^{2i \pi \alpha f}$</span>

</div>

---
title: "page 22"
layout: cpe-page
---

<img :src="`pages/p022.png`" class="fullpage">

---
title: "Synthèse de filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Synthèse de filtres RIF à phase linéaire</h1>

<div class="box box-block">

<div class="box-title">Illustration de la phase linéaire</div>

- Dans le cas d'un filtre à phase linéaire, rappelons que :
    			<span class="dmath">$\displaystyle H(f) = H_r(f)e^{i\theta (f)}$</span>
    			où $\theta(f)$ est une fonction linéaire de la fréquence
  - Autoriser $H_r(f)$ à prendre des valeurs négatives permet d'éliminer les sauts de phase de $\pi$ dans $\Phi(f)$

</div>

---
title: "Synthèse de filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Synthèse de filtres RIF à phase linéaire</h1>

<div class="box box-block">

<div class="box-title">Intérêt de la phase linéaire</div>

- <span class="dmath">$\displaystyle Y( f ) = X_r(f)e^{2i \pi \alpha f}$</span>
  - Toutes les fréquences du signal subissent le même décalage $\alpha$
  - Par TF inverse connue, on obtient dans le domaine temporel : 
    			<span class="dmath">$\displaystyle y[n] = x_r[n+\alpha]$</span>
    			avec $x_r[n]$, la TFTD inverse du produit entre $X(f)$ et $H_r(f)$

</div>

---
title: "Synthèse de filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Synthèse de filtres RIF à phase linéaire</h1>

<div class="box box-block">

<div class="box-title">Intérêt de la phase linéaire</div>

- <span class="dmath">$\displaystyle Y( f ) = X_r(f)e^{2i \pi \alpha f}$</span>
  - Dans la bande passante ($H_r(f) = 1$), le signal n'est pas modifié par le filtrage :
    			<span class="dmath">$\displaystyle y[n] = x[n+\alpha]$</span>
    			$\alpha$ est appelé temps de propagation

</div>

---
title: "Propriétés des filtres RIF à phase linéaire"
layout: cpe-section
---

# Propriétés des filtres RIF à phase linéaire

---
title: "Propriétés des filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Propriétés des filtres RIF à phase linéaire</h1>

<div class="box box-thm">

<div class="box-title">Phase linéaire $\Leftrightarrow$ RI symétrique</div>

- \ctwo{Un filtre RIF à phase linéaire a une réponse impulsionnelle symétrique :}
    			<span class="dmath">$\displaystyle \boxed{h[n] = \pm h[M-1-n]}$</span>
  - Si $M$ est paire, la symétrie se fera entre les deux échantillons centraux
  - Selon le signe de $h[M-1-n]$, on parlera de RI symétrique ou anti-symétrique

</div>

---
title: "page 28"
layout: cpe-page
---

<img :src="`pages/p028.png`" class="fullpage">

---
title: "Propriétés des filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Propriétés des filtres RIF à phase linéaire</h1>

<div class="box box-calcul">

<div class="box-title">\faGears TZ d'une RI symétrique de longueur paire</div>

- La symétrie impose que $h[n] = h[M-1-n]$

</div>

---
title: "Propriétés des filtres RIF à phase linéaire"
layout: cpe
---

<h1 class="ftitle">Propriétés des filtres RIF à phase linéaire</h1>

<div class="box box-calcul">

<div class="box-title">\faGears TZ d'une RI symétrique de longueur paire</div>

- Rappelons que la fonction de transfert est la TZ de la RI
  - Prenons l'exemple d'une RI symétrique de longueur $M$ paire :
     			<span class="dmath">$\displaystyle H(z) = \sum_{n=0}^{M-1}h[n]z^{-n} = \sum_{n=0}^{M/2-1}h[n]z^{-n} + \sum_{n=M/2}^{M-1}h[n]z^{-n}$</span>
  - Or, nous savons que la symétrie impose que :
     			<span class="dmath">$\displaystyle h[n] = h[M-1-n]$</span>

</div>

---
title: "Analyse formelle"
layout: cpe
---

<h1 class="ftitle">Analyse formelle</h1>

<div class="box box-calcul">

<div class="box-title">\faGears TZ d'une RI symétrique de longueur paire</div>

- <span class="dmath">$\displaystyle H(z) = \sum_{n=0}^{M/2-1}h[n]z^{-n} + \sum_{n=M/2}^{M-1}h[n]z^{-n}$</span>
  - <span class="dmath">$\displaystyle H(z) = \sum_{n=0}^{M/2-1}h[n]z^{-n} + \sum_{n=M/2}^{M-1}h[M-1-n]z^{-n}$</span>
  - En posant $m = M-1-n$, il vient que : 
     			<span class="dmath">$\displaystyle H(z) = \sum_{n=0}^{M/2-1}h[n]z^{-n} + \sum_{m=0}^{M/2-1}h[m]z^{-(M-1-m)}$</span>

</div>

---
title: "Analyse formelle"
layout: cpe
---

<h1 class="ftitle">Analyse formelle</h1>

<div class="box box-calcul">

<div class="box-title">\faGears TZ d'une RI symétrique de longueur paire</div>

<span class="dmath">$\displaystyle \begin{aligned}H(z) &= \sum_{n=0}^{M/2-1}h[n]z^{-n} + \sum_{m=0}^{M/2-1}h[m]z^{-(M-1-m)}\\
 			&= z^{-\frac{M-1}{2}} \left( \sum_{n=0}^{M/2-1}h[n]z^{\frac{M-1}{2}-n} + \sum_{m=0}^{M/2-1}h[m]z^{-(\frac{M-1}{2}-m)} \right)\\
 			&=  z^{-\frac{M-1}{2}}  \sum_{n=0}^{M/2-1}h[n]\left( z^{\frac{M-1}{2}-n} + z^{-(\frac{M-1}{2}-n)}\right)\end{aligned}$</span>

</div>

---
title: "Analyse formelle"
layout: cpe
---

<h1 class="ftitle">Analyse formelle</h1>

<div class="box box-calcul">

<div class="box-title">\faGears TZ d'une RI symétrique de longueur paire</div>

- <span class="dmath">$\displaystyle H(z) = z^{-\frac{M-1}{2}}  \sum_{n=0}^{M/2-1}h[n]\left( z^{\frac{M-1}{2}-n} + z^{-(\frac{M-1}{2}-n)}\right)$</span>
  - Passons dans le domaine fréquentiel en posant $z = e^{2i\pi f}$ :
     			<span class="dmath">$\displaystyle \begin{aligned}H(f) &= e^{-i\pi f(M-1)}  \sum_{n=0}^{M/2-1}h[n] \left( e^{2i\pi f (\frac{M-1}{2} - n)} + e^{-2i\pi f (\frac{M-1}{2} - n)}\right)\\
 				&= 2 e^{-i\pi f(M-1)}  \sum_{n=0}^{M/2-1}h[n] \cos\left(2\pi f(\frac{M-1}{2} - n)\right)\\
 				&= e^{-i\pi f(M-1)} H_r(f)\end{aligned}$</span>

</div>

---
title: "Analyse formelle"
layout: cpe
---

<h1 class="ftitle">Analyse formelle</h1>

<div class="box box-calcul">

<div class="box-title">\faGears TZ d'une RI symétrique de longueur paire</div>

- On obtient :
    			<span class="dmath">$\displaystyle \begin{aligned}H(f) &= e^{-i\pi f(M-1)}  \sum_{n=0}^{M/2-1}2 h[n] \cos\left(2\pi f(\frac{M-1}{2} - n)\right)\\
				&= e^{-i\pi f(M-1)} H_r(f)\end{aligned}$</span>
  - Ce résultat n'est valable que pour une RI symétrique et $M$ pair
  - Dans ce cas, le temps de propagation (retard) est proportionnel à $M$, et vaut :
    			<span class="dmath">$\displaystyle \alpha = -\dfrac{M-1}{2}$</span>

</div>

---
title: "Analyse formelle"
layout: cpe
---

<h1 class="ftitle">Analyse formelle</h1>

<div class="box box-calcul">

<div class="box-title">\faGears TZ d'une RI symétrique de longueur paire</div>

- Le même calcul peut être réalisé pour les autres symétries
  - Cela permet de déterminer les natures possibles des filtres fournis par chaque famille
  - Il est d'intérêt de relever les valeurs des filtres aux extrêmes de l'intervalle d'étude, en $f=0$ et $f=\frac{1}{2}$

</div>

---
title: "page 36"
layout: cpe-page
---

<img :src="`pages/p036.png`" class="fullpage">

---
title: "Exemple simplifié de synthèse"
layout: cpe
---

<h1 class="ftitle">Exemple simplifié de synthèse</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse simplifiée</div>

- Déterminer la réponse impulsionnelle d'un filtre RIF de longueur $M=4$ tel que :
    			<span class="dmath">$\displaystyle H_r(0) = 1 \qquad \text{et } \qquad H_r(\frac{1}{4}) = \frac{1}{2}$</span>
  - RI forcément symétrique (car $M$ pair et $H_r(0) \neq 0$)

</div>

---
title: "Exemple simplifié de synthèse"
layout: cpe
---

<h1 class="ftitle">Exemple simplifié de synthèse</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse simplifiée</div>

- Résolution d'un problème à deux inconnues ($h[0]$ et $h[1]$) pour lequel nous avons deux équations via les valeurs imposées de $H_r(f)$
  - RI symétrique et $M$ pair donnent : 
    			<span class="dmath">$\displaystyle H_r(f) = 2\sum_{n=0}^{1}h[n] \cos \left( 2\pi f (\frac{3}{2}-n) \right)$</span>

</div>

---
title: "Exemple simplifié de synthèse"
layout: cpe
---

<h1 class="ftitle">Exemple simplifié de synthèse</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse simplifiée</div>

- <span class="dmath">$\displaystyle \begin{aligned}\begin{cases}
					H_r(0) =& 2\left(h[0] + h[1]\right) = 1\\
					H_r(\frac{1}{4}) =& 2\left( h[0]\cos \left(\frac{3\pi}{4}\right) + h[1]\cos \left(\frac{\pi}{4}\right)\right) = \frac{1}{2}
				\end{cases}\end{aligned}$</span>
  - <span class="dmath">$\displaystyle \begin{aligned}\begin{cases}
				h[0] =& \frac{\sqrt{2} - 1}{4\sqrt{2}}\\
				h[1] =& \frac{\sqrt{2} + 1}{4\sqrt{2}}
			\end{cases}\end{aligned}$</span>
  - Les coefficients $h[2]$ et $h[3]$ sont déduits par symétrie

</div>

---
title: "page 40"
layout: cpe-page
---

<img :src="`pages/p040.png`" class="fullpage">

---
title: "Diagramme pôle-zéro"
layout: cpe
---

<h1 class="ftitle">Diagramme pôle-zéro</h1>

<div class="box box-block">

<div class="box-title">Positionnement des zéros</div>

- La fonction de transfert d'un filtre RIF de longueur $M$ s'écrit :
    			<span class="dmath">$\displaystyle H(z) = h[0] + h[1]z^{-1} + h[2]z^{-2} + \dots + h[M-1]z^{-(M-1)}$</span>
    			Si la RI est symétrique et que $M$ est pair, on a montré que : 
    			<span class="dmath">$\displaystyle H(z) = z^{-\frac{M-1}{2}}\sum_{n=0}^{M/2-1}h[n]\left( z^{\frac{M-1}{2}-n} + z^{-(\frac{M-1}{2}-n)}\right)$</span>

</div>

---
title: "Diagramme pôle-zéro"
layout: cpe
---

<h1 class="ftitle">Diagramme pôle-zéro</h1>

<div class="box box-block">

<div class="box-title">Positionnement des zéros</div>

- <span class="dmath">$\displaystyle H(z) = z^{-\frac{M-1}{2}}\sum_{n=0}^{M/2-1}h[n]\left( z^{\frac{M-1}{2}-n} + z^{-(\frac{M-1}{2}-n)}\right)$</span>
  - On constate alors que :
    			<span class="dmath">$\displaystyle H(z^{-1}) = z^{\frac{M-1}{2}}\sum_{n=0}^{M/2-1}h[n]\left( z^{-(\frac{M-1}{2}-n)} + z^{\frac{M-1}{2}-n} \right) = z^{M-1}H(z)$</span>
  - On en déduit que si $z_k$ est un zéro/pôle de $H(z)$, alors $z_k^{-1}$ est également un zéro/pôle de $H(z)$
  - Ce résultat se généralise pour les autres configurations

</div>

---
title: "Diagramme pôle-zéro"
layout: cpe
---

<h1 class="ftitle">Diagramme pôle-zéro</h1>

<div class="box box-aretenir">

<div class="box-title">Aretenir</div>

**Positionnement des zéros**
		

  - Les zéros réels apparaissent donc par groupes de deux : $z_k$ et $z_k^{-1}$
  - Rappelons que pour respecter la symétrie hermitienne (RI réelle), les complexes conjugués des zéros complexes sont également racines de $H(z)$
  - Dans ce cas, les zéros complexes vont donc par groupes de quatre : $z_k$, $z_k^{-1}$, $z_k^\ast$ et $(z_k^{-1})^\ast$

</div>

---
title: "page 44"
layout: cpe-page
---

<img :src="`pages/p044.png`" class="fullpage">

---
title: "Synthèse par la méthode des fenêtres"
layout: cpe-section
---

# Synthèse par la méthode des fenêtres

---
title: "Méthode des fenêtres"
layout: cpe
---

<h1 class="ftitle">Méthode des fenêtres</h1>

<div class="box box-block">

<div class="box-title">Principe</div>

- Définir $H_d(f)$ le gabarit idéal du gain complexe
  - Calculer $h_d[n]$ par TFTD inverse
  - Limiter $h_d[n]$ dans le temps par fenêtrage avec $w[n]$
  - On obtient $h[n]$, RI du filtre synthétisé :
    			<span class="dmath">$\displaystyle \boxed{h[n] = h_d[n].w[n]}$</span>

</div>

---
title: "Méthode des fenêtres"
layout: cpe
---

<h1 class="ftitle">Méthode des fenêtres</h1>

<div class="box box-block">

<div class="box-title">Dégradation du profil fréquentiel</div>

- <span class="dmath">$\displaystyle \boxed{h[n] = h_d[n].w[n]}$</span>
  - La multiplication de $h_d[n]$ par $w[n]$ induit dans le domaine fréquentiel :
    			<span class="dmath">$\displaystyle \boxed{H(f) = H_d(f)\ast W(f)}$</span>
  - Dégradation du profil fréquentiel idéal (dépend de $w[n]$)

</div>

---
title: "Méthode des fenêtres"
layout: cpe
---

<h1 class="ftitle">Méthode des fenêtres</h1>

<div class="box box-block">

<div class="box-title">Exemple avec $w[n]$ fenêtre rectangulaire</div>

- <span class="dmath">$\displaystyle w[n] = \begin{cases}
			1 \quad& \text{pour } 0\leq n \leq M-1\\
			0 \quad& \text{ailleurs}
			\end{cases}$</span>
  - Dans le domaine fréquentiel, on a :
    			<span class="dmath">$\displaystyle W(f) = \sum_{n=0}^{M-1}e^{-2i\pi nf} = \begin{cases}
			M \quad& \text{pour } f=0\\
			\frac{1 - e^{-2i\pi fM}}{1 - e^{-2i\pi f}} \quad& \text{pour } f\neq 0
			\end{cases}$</span>
  - Soit, pour $f\neq 0$ :
    			<span class="dmath">$\displaystyle W(f) = e^{-i\pi f(M-1)} \frac{\sin(\pi fM)}{\sin(\pi f)}$</span>

</div>

---
title: "page 49"
layout: cpe-page
---

<img :src="`pages/p049.png`" class="fullpage">

---
title: "page 50"
layout: cpe-page
---

<img :src="`pages/p050.png`" class="fullpage">

---
title: "page 51"
layout: cpe-page
---

<img :src="`pages/p051.png`" class="fullpage">

---
title: "page 52"
layout: cpe-page
---

<img :src="`pages/p052.png`" class="fullpage">

---
title: "page 53"
layout: cpe-page
---

<img :src="`pages/p053.png`" class="fullpage">

---
title: "page 54"
layout: cpe-page
---

<img :src="`pages/p054.png`" class="fullpage">

---
title: "Méthode des fenêtres"
layout: cpe
---

<h1 class="ftitle">Méthode des fenêtres</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse d'un filtre passe-bas à phase linéaire</div>

- On fixe la fréquence de coupure telle que :
    			<span class="dmath">$\displaystyle |H_d(f)| = \begin{cases}
			1 \quad& |f| < f_c\\
			0 \quad& \text{ailleurs}
			\end{cases}$</span>
  - Seuls les filtres à RI symétriques peuvent conduire à un filtre passe-bas
  - Pour ces filtres, on aura :
    			<span class="dmath">$\displaystyle H(f) = e^{-i\pi f(M-1)}H_r(f)$</span>

</div>

---
title: "Méthode des fenêtres"
layout: cpe
---

<h1 class="ftitle">Méthode des fenêtres</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse d'un filtre passe-bas à phase linéaire</div>

- On impose la condition de phase linéaire au filtre désiré :
    			<span class="dmath">$\displaystyle H_d(f) = \begin{cases}
			e^{-i\pi f(M-1)} \quad& |f| < f_c\\
			0 \quad& f_c \leq |f| \leq \frac{1}{2}
			\end{cases}$</span>
  - Le calcul de la TFTD inverse s'écrit :
    			<span class="dmath">$\displaystyle h_d[n] = \int_{-1/2}^{1/2} e^{-i\pi f(M-1)} e^{2i\pi f n}df$</span>

</div>

---
title: "Méthode des fenêtres"
layout: cpe
---

<h1 class="ftitle">Méthode des fenêtres</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse d'un filtre passe-bas à phase linéaire</div>

- <span class="dmath">$\displaystyle h_d[n] = \int_{-f_c}^{f_c} e^{-i\pi f(M-1)} e^{2i\pi f n}df$</span>
  - Soit :
    			<span class="dmath">$\displaystyle h_d[n] = \begin{cases}
			\frac{\sin\left(2\pi f_c (n - \frac{M-1}{2})\right)}{\pi(n-\frac{M-1}{2})} \quad& \text{pour } n\neq \frac{M-1}{2}\\
			2f_c \quad& \text{pour } n=\frac{M-1}{2} \quad (M\text{ impair})
			\end{cases}$</span>

</div>

---
title: "Méthode des fenêtres"
layout: cpe
---

<h1 class="ftitle">Méthode des fenêtres</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse d'un filtre passe-bas à phase linéaire</div>

- Après multiplication de $h_d[n]$ par une fenêtre rectangulaire de longueur $M$, on obtient :
    			<span class="dmath">$\displaystyle h[n] = \begin{cases}
			\frac{\sin\left(2\pi f_c (n - \frac{M-1}{2})\right)}{\pi(n-\frac{M-1}{2})} \quad& \text{pour } 0 \leq n \leq M-1 \quad (n\neq \frac{M-1}{2})\\
			2f_c \quad& \text{pour } n=\frac{M-1}{2} \quad (M\text{ impair})\\
			0 \quad& \text{ailleurs}
			\end{cases}$</span>

</div>

---
title: "page 59"
layout: cpe-page
---

<img :src="`pages/p059.png`" class="fullpage">

---
title: "page 60"
layout: cpe-page
---

<img :src="`pages/p060.png`" class="fullpage">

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
title: "page 64"
layout: cpe-page
---

<img :src="`pages/p064.png`" class="fullpage">

---
title: "page 65"
layout: cpe-page
---

<img :src="`pages/p065.png`" class="fullpage">

---
title: "Synthèse par échantillonnage fréquentiel"
layout: cpe-section
---

# Synthèse par échantillonnage fréquentiel

---
title: "Synthèse par échantillonnage fréquentiel"
layout: cpe
---

<h1 class="ftitle">Synthèse par échantillonnage fréquentiel</h1>

<div class="box box-block">

<div class="box-title">Synthèse d'un filtre passe-bas à phase linéaire</div>

- On part de la relation $H(f)$ en fonction de $h[n]$
  - En spécifiant $H(f)$ pour un certain nombre de fréquences régulièrement espacées : $f_k = \frac{k+\alpha}{M}$, on forme un système de $M$ équations à $M$ inconnues
  - Exemple : pour $M$ pair et $h[n]$ symétrique, il suffit de $\frac{M}{2}$ fréquences

</div>

---
title: "page 68"
layout: cpe-page
---

<img :src="`pages/p068.png`" class="fullpage">

---
title: "Synthèse à oscillations contrôlées"
layout: cpe-section
---

# Synthèse à oscillations contrôlées

---
title: "page 70"
layout: cpe-page
---

<img :src="`pages/p070.png`" class="fullpage">

---
title: "Synthèse à oscillations contrôlées"
layout: cpe
---

<h1 class="ftitle">Synthèse à oscillations contrôlées</h1>

<div class="box box-block">

<div class="box-title">Filtres optimaux</div>

<div class="cols">

<div>

- {Son implémentation requiert de spécifier ces quelques paramètres :}
			

            - {$M$, la longueur désirée}
            - {les bornes supérieures et inférieures des bandes passantes ($f_p$), et atténuées ($f_s$) (avec bande de transition)}
            - {la valeur du gain désiré dans chacune des bandes fréquentielles}

</div>

<div>

- {Tous types de filtres peuvent être réalisés avec un très bon contrôle des fréquences critiques}
    - {Pas de contrôle direct de l'amplitude des oscillations}

</div>

</div>

</div>

	

<div class="box box-idee">

<div class="box-title">Idee</div>

{Comment fonctionne l'algorithme de Parks et McClellan (adaptation de Remez pour la synthèse de FIR) ?}

</div>

---
title: "Pourquo l'algorithme est-il certain de converger ?"
layout: cpe
---

<h1 class="ftitle">Pourquo l'algorithme est-il certain de converger ?</h1>

<div class="box box-thm">

<div class="box-title">Théorème d'équi-oscillation de Chebychev</div>

Soit $f$ une fonction continue de $[a,b]$ à $\mathbb{R}$. Parmi tous les polynômes de degré $\leq n$, le polynôme $g$ minimise la norme uniforme de la différence $\|f- g\|_{\infty }$ si et seulement s'il existe $n + 2$ points $a\leq x_{0}<x_{1}<\cdots <x_{n+1}\leq b$ tel que $f(x_{i})- g(x_{i})=\sigma (-1)^{i}\|f-g\|_{\infty }$ où $\sigma$ est soit -1 soit +1.

</div>

---
title: "page 73"
layout: cpe-page
---

<img :src="`pages/p073.png`" class="fullpage">

---
title: "page 74"
layout: cpe-page
---

<img :src="`pages/p074.png`" class="fullpage">

---
title: "page 75"
layout: cpe-page
---

<img :src="`pages/p075.png`" class="fullpage">

---
title: "page 76"
layout: cpe-page
---

<img :src="`pages/p076.png`" class="fullpage">

---
title: "page 77"
layout: cpe-page
---

<img :src="`pages/p077.png`" class="fullpage">

---
title: "page 78"
layout: cpe-page
---

<img :src="`pages/p078.png`" class="fullpage">

---
title: "page 79"
layout: cpe-page
---

<img :src="`pages/p079.png`" class="fullpage">

---
title: "page 80"
layout: cpe-page
---

<img :src="`pages/p080.png`" class="fullpage">

---
title: "page 81"
layout: cpe-page
---

<img :src="`pages/p081.png`" class="fullpage">

---
title: "page 82"
layout: cpe-page
---

<img :src="`pages/p082.png`" class="fullpage">

---
title: "page 83"
layout: cpe-page
---

<img :src="`pages/p083.png`" class="fullpage">

---
title: "page 84"
layout: cpe-page
---

<img :src="`pages/p084.png`" class="fullpage">

---
title: "page 85"
layout: cpe-page
---

<img :src="`pages/p085.png`" class="fullpage">

---
title: "Synthèse à oscillations contrôlées"
layout: cpe
---

<h1 class="ftitle">Synthèse à oscillations contrôlées</h1>

<div class="box box-block">

<div class="box-title">Filtres optimaux<br></div>

{Utilisation de relations empiriques entre les caractéristiques du filtre : $f_p$, $f_s$, $M$, $\delta_p$, $\delta_s$}
		

  - Par exemple, la relation de Kaiser pour un filtre passe-bas :
    			<span class="dmath">$\displaystyle \hat{M} = \left\lceil \dfrac{-20\log_{10}\left( \sqrt{\delta_a \delta_p} \right)-13}{14.6 | f_a - f_p |} \right\rceil + 1$</span>
  - Remarquons que $M$ est inversement proportionnel à la largeur de transition
  - $M$ est inversement proportionnel aux amplitudes des oscillations

</div>

---
title: "Synthèse à oscillations contrôlées"
layout: cpe
---

<h1 class="ftitle">Synthèse à oscillations contrôlées</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse d'un filtre passe-bas</div>

- Construction d'un filtre passe-bas :
			

        - $f_c = 0.2$ : on pose $f_p = 0.2$ et $f_a = 0.23$
        - $\delta_p = 0.01$ et $\delta_a = 0.01$
  - Estimons l'ordre du filtre nécessaire :
    		<span class="dmath">$\displaystyle M =  \left \lceil \dfrac{-20\log_{10}\left( \sqrt{0.01\times 0.01} \right)-13}{14.6 | 0.23 - 0.20 |} \right\rceil + 1 = 63$</span>

</div>

---
title: "page 88"
layout: cpe-page
---

<img :src="`pages/p088.png`" class="fullpage">

---
title: "page 89"
layout: cpe-page
---

<img :src="`pages/p089.png`" class="fullpage">

---
title: "page 90"
layout: cpe-page
---

<img :src="`pages/p090.png`" class="fullpage">

---
title: "Synthèse à oscillations contrôlées"
layout: cpe
---

<h1 class="ftitle">Synthèse à oscillations contrôlées</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse d'un filtre passe-bas</div>

- La RI générée est bien symétrique
  - Si la largeur de la zone de transition est augmentée, l'ordre du filtre diminue, à amplitude d'oscillations équivalente
  - Prenons $f_p = 0.20$ et $f_a=0.26$, nous obtenons $M=32$

</div>

---
title: "page 92"
layout: cpe-page
---

<img :src="`pages/p092.png`" class="fullpage">

---
title: "page 93"
layout: cpe-page
---

<img :src="`pages/p093.png`" class="fullpage">

---
title: "Take-Home Message"
layout: cpe
---

<h1 class="ftitle">Take-Home Message</h1>

<div class="box box-aretenir">

<div class="box-title">Aretenir</div>

<div class="cols">

<div>

{
					

<div class="box box-block">

<div class="box-title">{Filtres RIF}</div>

- Peuvent avoir une phase linéaire
      - Forcément stable
      - Pas de récursivité : pas de propagation d'erreurs numériques
      - Moins efficace qu'un filtre RII ayant les mêmes caractéristiques

			}

</div>

</div>

<div>

<div class="box box-block">

<div class="box-title">{Méthodes de Synthèse}</div>

{
					

      - Synthèse par la méthode des Fenêtres
      - Synthèse par échantillonnage fréquentiel
      - Synthèse par la méthode de Parks-McClellan (Remez)

</div>

				}

</div>

</div>

</div>

---
title: "Références"
layout: cpe
---

<h1 class="ftitle">Références</h1>

\nocite{Mitra2006,Proakis1996,Gache2018,Rabiner1975}
	\printbibliography
