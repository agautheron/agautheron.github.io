---
theme: default
title: "Signaux aléatoires - Caractérisation"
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

<div class="ab" style="left:100px;top:394px;width:774px;height:198px;padding:10px 14px;"><div style="font-size:35px;font-weight:bold;color:#463F5F;line-height:1.2">Traitement des Signaux Aléatoires</div><div style="font-size:26px;color:#0BBBEF;margin-top:6px">Caractérisation des signaux aléatoires</div><div style="font-size:22px;color:#0BBBEF">S7  ·  theyear  - advanceyear by -1 theyear</div><div style="font-size:20px;color:#0BBBEF;text-align:right;margin-top:14px">Marion Foare, Arthur Gautheron</div></div>

---
title: "Signaux Aléatoires"
layout: cpe-section
---

# Signaux Aléatoires

---
title: "page 3"
layout: cpe-page
---

<img :src="`pages/p003.png`" class="fullpage">

---
title: "page 4"
layout: cpe-page
---

<img :src="`pages/p004.png`" class="fullpage">

---
title: "Signal aléatoire"
layout: cpe
---

<h1 class="ftitle">Signal aléatoire</h1>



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
title: "page 8"
layout: cpe-page
---

<img :src="`pages/p008.png`" class="fullpage">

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
title: "Caractérisation statistique d'un SA"
layout: cpe-section
---

# Caractérisation statistique d'un SA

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
title: "page 14"
layout: cpe-page
---

<img :src="`pages/p014.png`" class="fullpage">

---
title: "page 15"
layout: cpe-page
---

<img :src="`pages/p015.png`" class="fullpage">

---
title: "Moments d'ordre 2 de \Xt entre deux dates"
layout: cpe
---

<h1 class="ftitle">Moments d'ordre 2 de \Xt entre deux dates</h1>

\mf{

- comparaison entre 2 instants
- auto car même SA en 2 instants différents
- autocovar = autocorr du signal centré

}

› **Entre deux instants $t_1$ et $t_2$ :**

<div class="box box-definition">

<div class="box-title">Autocorrélation</div>

<span class="dmath">$\displaystyle \autocorr[X](t_1,t_2) := \esp{ X(t_1) X^\ast(t_2) }$</span>

</div>

- **caractériser l'évolution  de l'amplitude** au cours du temps
- accéder aux caractéristiques spectrales moyennes

<div class="box box-thm">

<div class="box-title">Lien entre la puissance moyenne et l'autocorrélation</div>

La puissance moyenne  correspond à l'autocorrélation calculée en $t_1=t_2$ : 
	<span class="dmath">$\displaystyle \Pm[X](t_0) = \autocorr[X](t_0,t_0).$</span>

</div>

---
title: "Moments croisés d'ordre 2 de \Xt entre deux dates"
layout: cpe
---

<h1 class="ftitle">Moments croisés d'ordre 2 de \Xt entre deux dates</h1>

\mf{

- inter car corrélation ou covariance entre 2 SA différents
- intercorrélation pas symétrique

}

**Entre deux instants $t_1$ et $t_2$ :**

<div class="box box-definition">

<div class="box-title">Intercorrélation</div>

<span class="dmath">$\displaystyle \autocorr[X,Y](t_1,t_2) := \esp{ X(t_1) Y^\ast(t_2) }$</span>

</div>

- **mesures de similarité** entre 2 SA $X(t)$ et $Y(t)$ à 2 instants
- permet de rechercher si le premier signal (un "motif") est présent dans le second

<div class="box box-attention">

<div class="box-title">Attention</div>

L'intercorrélation n'est pas symétrique :  
	<span class="dmath">$\displaystyle \autocorr[X, Y] \neq \autocorr[Y ,X]$</span>

</div>

---
title: "Stationnarité et Ergodicité"
layout: cpe-section
---

# Stationnarité et Ergodicité

---
title: "Stationnarité"
layout: cpe
---

<h1 class="ftitle">Stationnarité</h1>

\mf{

- on a regardé les propriétés en plusieurs instants
- entre deux instants, les moments peuvent être différents
- stationnarité : les moments statistiques ne dépendant pas de l'instant considéré, on peut considérer un seul instant

}

<div class="box box-definition">

<div class="box-title">Stationnarité (au sens strict)</div>

Un SA est si **stationnaire** si toutes ses propriétés statistiques (moments d'ordre $n$) sont **indépendantes du temps** :
		<span class="dmath">$\displaystyle \forall n, \forall (t_1, t_2),  \qquad \esp{\vert X(t_1)\vert^n} = \esp{\vert X(t_2)\vert^n} \equiv m_X^{(n)} = cste.$</span>

</div>

- simplifie  l'étude des signaux aléatoires
- difficile à vérifier à n'importe quel ordre...

---
title: "Stationnarité au sens faible"
layout: cpe
---

<h1 class="ftitle">Stationnarité au sens faible</h1>

<div class="box box-definition">

<div class="box-title">Stationnarité à l'ordre 1</div>

- la moyenne statistique ne dépend pas du temps : 
    		<span class="dmath">$\displaystyle \forall t, \ \esp{\Xt} \equiv m_X = cste;$</span>

</div>

		
		

<div class="box box-definition">

<div class="box-title">Stationnarité à l'ordre 2</div>

- SA stationnaire à l'ordre 1,
  - l'autocorrélation  ne dépend que de la différence $\tau = t_1- t_2$ entre 2 instants : 
    		<span class="dmath">$\displaystyle \forall t_1,t_2, 	\autocorr[X](t_1,t_2) = \autocorr[X](\tau) = \autocorr[X](t_1-t_2).$</span>

</div>

<div class="box box-thm">

<div class="box-title">Puissance moyenne statistique d'un signal stationnaire à l'ordre 2</div>

<span class="dmath">$\displaystyle \Pm[X] = \autocorr[X](0) = constante$</span>

</div>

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
title: "page 25"
layout: cpe-page
---

<img :src="`pages/p025.png`" class="fullpage">

---
title: "page 26"
layout: cpe-page
---

<img :src="`pages/p026.png`" class="fullpage">

---
title: "page 27"
layout: cpe-page
---

<img :src="`pages/p027.png`" class="fullpage">

---
title: "page 28"
layout: cpe-page
---

<img :src="`pages/p028.png`" class="fullpage">

---
title: "page 29"
layout: cpe-page
---

<img :src="`pages/p029.png`" class="fullpage">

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
title: "page 36"
layout: cpe-page
---

<img :src="`pages/p036.png`" class="fullpage">

---
title: "Ergodicité"
layout: cpe
---

<h1 class="ftitle">Ergodicité</h1>

\mf{

- regarder à un instant $t_0$ est pareil que considérer une seule réalisation
- prop très forte
- une réalisation du signal peut être trop courte, donc mauvaise estimation des propriétés temporelles (eg puissance avec la lim $t \rightarrow \infty$) et donc on recupère une meilleure estimation en répétant l'expérience et en utilisant l'estimation statistique en un seul instant
- OU pas assez de réalisations, mais on a accès à un signal suffisamment long donc on estime les propriétés à partir d'une seule réalisation

}

<div class="box box-definition">

<div class="box-title">Ergodicité</div>

Un signal aléatoire stationnaire est dit **ergodique** si ses propriétés statistiques peuvent être estimées à partir d'une seule réalisation suffisamment longue du SA.

</div>

<div class="box box-thm">

<div class="box-title">Théorème de Birkhoff</div>

Si un SA est ergodique, **ses moments statistiques et temporels sont égaux**.

</div>

- permet de remplacer le calcul des moyennes temporelles par celles statistiques
- **approcher les propriétés statistiques à partir d'une seule réalisation \xk**

<div class="box box-attention">

<div class="box-title">Attention</div>

Cette hypothèse est souvent difficile à vérifier, et est **communément admise**.

</div>

---
title: "Exemple : Sinus à phase aléatoire"
layout: cpe
---

<h1 class="ftitle">Exemple : Sinus à phase aléatoire</h1>

<div class="box box-exemple">

<div class="box-title">Sinus à phase aléatoire (suite)</div>

<span class="dmath">$\displaystyle X(t_0) = A \sin(2\pi\nu_0 t_0 + {\Phi}) = A\sin({\Phi} + p_0) \in [-A,A]$</span>
		
		› **Moyenne temporelle :** 
		<span class="dmath">$\displaystyle \bar m_X
		= \dlim_{D \to \infty} \dfrac{1}{2D}\dint_{-D}^{D} A \sin(2\pi\nu_0 t + \varphi) dt
		= 0 
		= \esp{X(t_0)}.$</span>
		› **Puissance moyenne temporelle :** 
		<span class="dmath">$\displaystyle \Pm[X]
		= \dlim_{D \to \infty} \dfrac{1}{2D}\dint_{-D}^{D} A^2 \sin^2(2\pi\nu_0 t + \varphi) dt
		= \dfrac{A^2}{2}
		= \esp{X(t_0)^2}.$</span>
		
		

<div style="text-align:right">

\good  ergodique

</div>

</div>

---
title: "page 39"
layout: cpe-page
---

<img :src="`pages/p039.png`" class="fullpage">

---
title: "page 40"
layout: cpe-page
---

<img :src="`pages/p040.png`" class="fullpage">

---
title: "Propriétés statistiques des signaux stationnaires"
layout: cpe
---

<h1 class="ftitle">Propriétés statistiques des signaux stationnaires</h1>

<div class="box box-important">

<div class="box-title">Important</div>

**\Xt stationnaire à l'ordre 2, de puissance moyenne finie**

</div>

› On prend $t=t_1$ et $\tau = t_1-t_2$ dans les définitions 

<div class="box box-definition">

<div class="box-title">Autocorrélation d'un signal stationnaire</div>

Si \Xt est stationnaire (au moins) à l'ordre 2, alors <span class="dmath">$\displaystyle \autocorr[X](\tau) = \esp{X(t) X^\ast(t-\tau)} .$</span>

</div>

---
title: "page 42"
layout: cpe-page
---

<img :src="`pages/p042.png`" class="fullpage">

---
title: "page 43"
layout: cpe-page
---

<img :src="`pages/p043.png`" class="fullpage">

---
title: "page 44"
layout: cpe-page
---

<img :src="`pages/p044.png`" class="fullpage">

---
title: "Propriétés statistiques des signaux stationnaires"
layout: cpe
---

<h1 class="ftitle">Propriétés statistiques des signaux stationnaires</h1>

<div class="box box-important">

<div class="box-title">Important</div>

**\Xt et \Yt stationnaires à l'ordre 2, de puissance moyenne finie**

</div>

	
	

<div class="box box-definition">

<div class="box-title">Intercorrélation de signaux stationnaires</div>

<span class="dmath">$\displaystyle \autocorr[X Y](\tau) = \esp{X(t) Y^\ast(t-\tau)}$</span>

</div>

	
	

<div class="box box-definition">

<div class="box-title">Décorrélation</div>

\Xt et \Yt sont **décorrélés** à l'instant $t$ si  <span class="dmath">$\displaystyle \esp{X(t) Y^\ast(t)} =0.$</span>
		 
		\warning Attention, ils ne sont pas forcément indépendants !

</div>

---
title: "page 46"
layout: cpe-page
---

<img :src="`pages/p046.png`" class="fullpage">

---
title: "Analyse fréquentielle"
layout: cpe-section
---

# Analyse fréquentielle

---
title: "page 48"
layout: cpe-page
---

<img :src="`pages/p048.png`" class="fullpage">

---
title: "page 49"
layout: cpe-page
---

<img :src="`pages/p049.png`" class="fullpage">

---
title: "Signaux stationnaires : DSP"
layout: cpe
---

<h1 class="ftitle">Signaux stationnaires : DSP</h1>

<div class="box box-thm">

<div class="box-title">Propriétés</div>

- $\sp[X](\nu) \geq 0$, réelle
  - Si \Xt est à valeurs réelles, $\sp[X](\nu)$ est une fonction réelle et pair

</div>

	

<div class="box box-thm">

<div class="box-title">Lien entre la DSP et la puissance moyenne</div>

La DSP $\sp[X](\nu)$ distribue la puissance moyenne de \Xt en fonction des fréquences. 
	

  - $\Pm[X] = \autocorr[X](0) = \dint_\R \sp[X](\nu) d\nu$
  - $\Pm[X, {[\nu_1, \nu_2]}] = \dint_{\nu_1}^{\nu_2} \sp[X](\nu) d\nu$

</div>

---
title: "page 51"
layout: cpe-page
---

<img :src="`pages/p051.png`" class="fullpage">

---
title: "Interspectre"
layout: cpe
---

<h1 class="ftitle">Interspectre</h1>

<div class="box box-definition">

<div class="box-title">Interspectre / Densité Spectrale d'Interaction</div>

L'**interspectre** (ou Densité Spectrale d'Interaction) du signal aléatoire \Xt est la TF de sa fonction d’intercorrélation :
		<span class="dmath">$\displaystyle \sp[X Y](\nu) = \TF(\autocorr[X Y](\tau)) = \dint_\R \autocorr[X Y](\tau) e^{-2i\pi\nu\tau} d\tau.$</span>

</div>

---
title: "Take-home message"
layout: cpe-section
---

# Take-home message

---
title: "page 54"
layout: cpe-page
---

<img :src="`pages/p054.png`" class="fullpage">

---
title: "page 55"
layout: cpe-page
---

<img :src="`pages/p055.png`" class="fullpage">

---
title: "Caractérisation de bruits connus"
layout: cpe-section
---

# Caractérisation de bruits connus

---
title: "Notions de bruit"
layout: cpe
---

<h1 class="ftitle">Notions de bruit</h1>

<div class="box box-definition">

<div class="box-title">Bruit</div>

<div style="text-align:center">

**Information parasite** venant dégrader le signal utile de manière **aléatoire**

</div>

</div>

À partir des caractéristiques statistiques (connues ou estimée) du bruit, on peut définir le traitement :

- filtrage (optimal) d'un signal bruité
- détection d'un signal dans du bruit (absence/présence du signal)
- filtrage prédictif

---
title: "page 58"
layout: cpe-page
---

<img :src="`pages/p058.png`" class="fullpage">

---
title: "Bruit blanc"
layout: cpe-section
---

# Bruit blanc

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
title: "Bruit blanc"
layout: cpe
---

<h1 class="ftitle">Bruit blanc</h1>

<div class="box box-definition">

<div class="box-title">Bruit blanc</div>

Processus aléatoire $B(t)$ dont la DSP est constante : 
	<span class="dmath">$\displaystyle \Gamma_B(\nu) \equiv \Gamma_0 = \text{constante}.$</span>

</div>

- Processus à **corrélation microscopique**, i.e. pas de corrélation entre les amplitudes du bruit blanc prises à 2 instants différents : <span class="dmath">$\displaystyle \autocorr[B](\tau) = 0 \quad \forall \tau \neq 0$</span>
- **Puissance moyenne infinie** :   $\Pm[B] = \autocorr[B](0) = \infty$
- \redbf{pas d'existence physique}

---
title: "page 63"
layout: cpe-page
---

<img :src="`pages/p063.png`" class="fullpage">

---
title: "Bruit blanc"
layout: cpe
---

<h1 class="ftitle">Bruit blanc</h1>

<div class="box box-thm">

<div class="box-title">Thm</div>

Dans le cas particulier du **bruit blanc Gaussien**, **la décorrélation entraine en général l'indépendance** des échantillons.

</div>

	
	

<div class="box box-important">

<div class="box-title">Important</div>

**La notion de bruit blanc est indépendante de la loi de probabilité**

</div>

	

- le bruit peut être gaussien sans être blanc (bruit coloré gaussien)
- le bruit peut être blanc sans être gaussien

---
title: "page 65"
layout: cpe-page
---

<img :src="`pages/p065.png`" class="fullpage">

---
title: "page 66"
layout: cpe-page
---

<img :src="`pages/p066.png`" class="fullpage">

---
title: "page 67"
layout: cpe-page
---

<img :src="`pages/p067.png`" class="fullpage">

---
title: "Bruit coloré"
layout: cpe-section
---

# Bruit coloré

---
title: "page 69"
layout: cpe-page
---

<img :src="`pages/p069.png`" class="fullpage">

---
title: "page 70"
layout: cpe-page
---

<img :src="`pages/p070.png`" class="fullpage">

---
title: "page 71"
layout: cpe-page
---

<img :src="`pages/p071.png`" class="fullpage">

---
title: "page 72"
layout: cpe-page
---

<img :src="`pages/p072.png`" class="fullpage">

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
title: "Rapport Signal à Bruit (SNR)"
layout: cpe-section
---

# Rapport Signal à Bruit (SNR)

---
title: "Rapport Signal à Bruit (SNR) "
layout: cpe
---

<h1 class="ftitle">Rapport Signal à Bruit (SNR) </h1>

<div class="box box-thm">

<div class="box-title">SNR</div>

Le **Rapport Signal à Bruit (SNR)**  permet de quantifier le bruit présent dans une mesure, et est défini comme  le rapport des puissances moyennes du signal et du bruit :
<span class="dmath">$\displaystyle \mathrm{SNR} = \dfrac{\Pm[signal]}{\Pm[bruit]} .$</span>

Il est en général exprimé en $dB$ : 
<span class="dmath">$\displaystyle \mathrm{SNR}_{dB} = 10. \log_{10}(\mathrm{SNR} ).$</span>

</div>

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
title: "Exemple 2 : Impact du bruit de quantification"
layout: cpe
---

<h1 class="ftitle">Exemple 2 : Impact du bruit de quantification</h1>

<div class="box box-exemple">

<div class="box-title">Exemple</div>

**Calcul du SNR.**

On a

  - $\Pm[s] = \dfrac{1}{2}$
  - $\Pm[N_q] = \esp{N_q^2} = \dint_{-\infty}^{+\infty} n^2 \pdf[N_q](n) dn = \dfrac{q^2}{12}$

Donc
<span class="dmath">$\displaystyle SNR = \dfrac{\Pm[s]}{\Pm[N_q]} = 12 \ \dfrac{1}{q^2} = 12 \ \dfrac{ \Pm[s]	}{V^2} 2^{2R},$</span>

soit en $dB$ : <span class="dmath">$\displaystyle SNR_{dB} = 10 \log_{10} \left( 12 \ \dfrac{ \Pm[s]	}{V^2} 2^{2R} \right) \approx 10.8 + 10 \log_{10} \left(\dfrac{ \Pm[s]	}{V^2}  \right) + 6R.$</span>

</div>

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
title: "page 86"
layout: cpe-page
---

<img :src="`pages/p086.png`" class="fullpage">

---
title: "page 87"
layout: cpe-page
---

<img :src="`pages/p087.png`" class="fullpage">

---
title: "page 88"
layout: cpe-page
---

<img :src="`pages/p088.png`" class="fullpage">

---
title: "Take-home message"
layout: cpe-section
---

# Take-home message

---
title: "page 90"
layout: cpe-page
---

<img :src="`pages/p090.png`" class="fullpage">

---
title: "page 91"
layout: cpe-page
---

<img :src="`pages/p091.png`" class="fullpage">

---
title: "Caractérisation en sortie de filtre"
layout: cpe-section
---

# Caractérisation en sortie de filtre

---
title: "Filtrage"
layout: cpe
---

<h1 class="ftitle">Filtrage</h1>

<div class="box box-definition">

<div class="box-title">Definition</div>

Transformation appliquée à un signal pour en faciliter l'exploitation ultérieure.

</div>

	
	

- atténuation du bruit / débruitage,
- détection,
- extraction de composantes,
- synthèse de signaux ...

	
	

<div class="box box-important">

<div class="box-title">Important</div>

On se limitera dans ce cours à des **filtres linéaires invariants dans le temps**

</div>

---
title: "page 94"
layout: cpe-page
---

<img :src="`pages/p094.png`" class="fullpage">

---
title: "page 95"
layout: cpe-page
---

<img :src="`pages/p095.png`" class="fullpage">

---
title: "Rappels de filtrage"
layout: cpe-section
---

# Rappels de filtrage

---
title: "page 97"
layout: cpe-page
---

<img :src="`pages/p097.png`" class="fullpage">

---
title: "page 98"
layout: cpe-page
---

<img :src="`pages/p098.png`" class="fullpage">

---
title: "Filtrage linéaire d'un signal aléatoire"
layout: cpe-section
---

# Filtrage linéaire d'un signal aléatoire

---
title: "page 100"
layout: cpe-page
---

<img :src="`pages/p100.png`" class="fullpage">

---
title: "page 101"
layout: cpe-page
---

<img :src="`pages/p101.png`" class="fullpage">

---
title: "page 102"
layout: cpe-page
---

<img :src="`pages/p102.png`" class="fullpage">

---
title: "Caractérisation statistique en sortie de filtre"
layout: cpe-section
---

# Caractérisation statistique en sortie de filtre

---
title: "Moment d'ordre 1 : valeur moyenne"
layout: cpe
---

<h1 class="ftitle">Moment d'ordre 1 : valeur moyenne</h1>

\hypXstat
	
	

<div class="box box-thm">

<div class="box-title">Valeur moyenne en sortie de filtre</div>

<span class="dmath">$\displaystyle m_Y = H(0) m_X \qquad  \text{avec}\qquad H(0) = \dint_\R h(u) du$</span>

</div>

	
	
	
	
	\alt{

- **\Yt  stationnaire à l'ordre 1** : 
  				\liveproof{<span class="dmath">$\displaystyle \esp{Y(t)} =  H(0)\esp{X(t)} = H(0) m_X = m_Y,$</span>}
- Si \Xt est centré, alors \Yt est centré :
  				\liveproof{<span class="dmath">$\displaystyle \esp{Y(t)} =  H(0).0 = 0.$</span>}

	}{
		\liveproof{
			<span class="dmath">$\displaystyle \begin{aligned}\esp{Y(t)} 	  = \esp{h(t)\ast X(t)} 
				&= \esp{\dint_\R h(u) X(t-u) du} \\
				&= \dint_\R h(u) \esp{X(t-u)} du\\
				&= \esp{X(t)} \dint_\R h(u) du\\
				&= H(0)\esp{X(t)}\end{aligned}$</span> 
		}
		
	}

---
title: "Moments d'ordre 2 : autocorrélation"
layout: cpe
---

<h1 class="ftitle">Moments d'ordre 2 : autocorrélation</h1>

\hypXstat
		
	

<div class="box box-thm">

<div class="box-title">Autocorrélation en sortie de filtre</div>

<span class="dmath">$\displaystyle \autocorr[Y](\tau) = (h^\ast \ast h  \ast \autocorr[X])(\tau).$</span>

</div>

	
	

- **\Yt  stationnaire à l'ordre 2**

	
	
	\liveproof{
		<span class="dmath">$\displaystyle \begin{aligned}\autocorr[Y](t_1,t_2) 
			  := \esp{ Y(t_1) Y^\ast(t_2) }
			&= \esp{\!  \dint_\R \!  h(u) X(t_1-u) du \! \dint_\R \! h^\ast(v) X^\ast(t_2-v) dv}\\
			&= \dint_\R \dint_\R \!  h(u) h^\ast(v) \ \esp{X(t_1-u) X^\ast(t_2-v)} du dv
			\\[-.8cm]\end{aligned}$</span>

		Or  $\autocorr[X]$ ne dépend que de la différence des dates $\tilde t_1 = t_1-u$ et $\tilde t_2 = t_2-v$. En posant $\tau=t_1 - t_2$ :
		<span class="dmath">$\displaystyle \begin{aligned}\autocorr[Y](t_1,t_2) 
			&= \dint_\R \dint_\R h(u) h^\ast(v) \ \autocorr[X](\tau-u +v) du dv
			= \dint_\R  h^\ast(v) \left[\dint_\R  h(u)\  \autocorr[X](\tau-u +v) du\right] dv
			= (h^\ast \ast h  \ast \autocorr[X])(\tau)\end{aligned}$</span>
	}

---
title: "page 107"
layout: cpe-page
---

<img :src="`pages/p107.png`" class="fullpage">

---
title: "page 108"
layout: cpe-page
---

<img :src="`pages/p108.png`" class="fullpage">

---
title: "Caractérisation spectrale en sortie de filtre"
layout: cpe-section
---

# Caractérisation spectrale en sortie de filtre

---
title: "Densité Spectrale de Puissance"
layout: cpe
---

<h1 class="ftitle">Densité Spectrale de Puissance</h1>

<div class="box box-thm">

<div class="box-title">DSP en sortie de filtre</div>

<span class="dmath">$\displaystyle \sp[Y](\nu) = H(\nu)^\ast H(\nu) \sp[X](\nu) = \vert H(\nu)\vert^2\  \sp[X](\nu).$</span>

</div>

	\liveproof{Par Transformée de Fourier de l'autocorrélation, on déduit la DSP :
	<span class="dmath">$\displaystyle \sp[Y](\nu) = H(\nu)^\ast H(\nu) \sp[X](\nu) = \vert H(\nu)\vert^2\  \sp[X](\nu).$</span>	}

---
title: "Comparaison entrée/sortie"
layout: cpe-section
---

# Comparaison entrée/sortie

---
title: "page 112"
layout: cpe-page
---

<img :src="`pages/p112.png`" class="fullpage">

---
title: "page 113"
layout: cpe-page
---

<img :src="`pages/p113.png`" class="fullpage">

---
title: "page 114"
layout: cpe-page
---

<img :src="`pages/p114.png`" class="fullpage">

---
title: "Cas particulier : filtrage d'un signal Gaussien"
layout: cpe-section
---

# Cas particulier : filtrage d'un signal Gaussien

---
title: "page 116"
layout: cpe-page
---

<img :src="`pages/p116.png`" class="fullpage">

---
title: "page 117"
layout: cpe-page
---

<img :src="`pages/p117.png`" class="fullpage">

---
title: "page 118"
layout: cpe-page
---

<img :src="`pages/p118.png`" class="fullpage">

---
title: "page 119"
layout: cpe-page
---

<img :src="`pages/p119.png`" class="fullpage">

---
title: "Take-home message"
layout: cpe-section
---

# Take-home message

---
title: "page 121"
layout: cpe-page
---

<img :src="`pages/p121.png`" class="fullpage">
