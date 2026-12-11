---
theme: default
title: "Signaux aléatoires - Estimation"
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

<div class="ab" style="left:100px;top:394px;width:774px;height:198px;padding:10px 14px;"><div style="font-size:35px;font-weight:bold;color:#463F5F;line-height:1.2">Traitement des Signaux Aléatoires</div><div style="font-size:26px;color:#0BBBEF;margin-top:6px">Estimation</div><div style="font-size:22px;color:#0BBBEF">S7  ·  theyear  - advanceyear by 1 theyear</div><div style="font-size:20px;color:#0BBBEF;text-align:right;margin-top:14px">Marion Foare, Arthur Gautheron</div></div>

---
title: "Estimation"
layout: cpe-section
---

# Estimation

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
title: "page 8"
layout: cpe-page
---

<img :src="`pages/p008.png`" class="fullpage">

---
title: "Hypothèses d'estimation"
layout: cpe
---

<h1 class="ftitle">Hypothèses d'estimation</h1>

<div class="box box-important">

<div class="box-title">Important</div>

**On supposera que $X$ est réel, stationnaire et ergodique.**

</div>

	
	

<div class="box box-important">

<div class="box-title">Important</div>

**L'estimation $\hat \theta$ est une variable aléatoire**, puisqu'elle dépend de la/les réalisation(s) considérée(s) pour l'obtenir.<br>
		› On définira les estimateurs directement à partir du SA \Xn, plutôt qu'en fonction de l'une de ses réalisations $\xkn$.

</div>

	
	

<div class="box box-exemple">

<div class="box-title">Estimation de la moyenne statistique $m_X$ d'un signal aléatoire stationnaire</div>

<span class="dmath">$\displaystyle \hat m_X =  \dfrac{1}{K} \dsum_{k=0}^{K-1} \xk[t_0] = \dfrac{1}{N} \dsum_{n=0}^{N-1} \xkn =  \dfrac{1}{N}\dsum_{n=0}^{N-1} X[n]$</span>

</div>

---
title: "Mesures de performance d'un estimateur"
layout: cpe-section
---

# Mesures de performance d'un estimateur

---
title: "Mesures de performance d'un estimateur"
layout: cpe
---

<h1 class="ftitle">Mesures de performance d'un estimateur</h1>

<div class="box box-idee">

<div class="box-title">Idee</div>

On cherche une estimation $\hat \theta$ de $\theta$ la plus proche possible du vrai $\theta$.

</div>

	
	

- nécessité de **quantifier "l'erreur" d'estimation** pour comparer les estimateurs entre eux
- $\hat\theta$ étant une variable aléatoire, on s'appuiera sur des **critères statistiques** :
		

    - biais (ordre 1)
    - variance d'estimation (ordre 2)
    - précision d'estimation

---
title: "page 12"
layout: cpe-page
---

<img :src="`pages/p012.png`" class="fullpage">

---
title: "Biais d'estimation"
layout: cpe
---

<h1 class="ftitle">Biais d'estimation</h1>

<div class="box box-definition">

<div class="box-title">Estimateur non biaisé</div>

Un estimateur est dit **non biaisé** si son biais est nul.

</div>

	
	

<div class="box box-definition">

<div class="box-title">Estimateur asymptotiquement non biaisé</div>

Un estimateur est dit **asymptotiquement non biaisé** si<br>[-12pt] 
		<span class="dmath">$\displaystyle \biais{\hat \theta} \underset{N \to +\infty}{\to} 0.$</span>

</div>

---
title: "Erreur Quadratique Moyenne (MSE)"
layout: cpe
---

<h1 class="ftitle">Erreur Quadratique Moyenne (MSE)</h1>

\mf{La {MSE} est un premier critère permettant de quantifier la variation de la puissance de l'estimateur}

	

<div class="box box-definition">

<div class="box-title">Erreur Quadratique Moyenne (MSE)</div>

La **MSE** quantifie la dispersion des valeurs estimées $\hat \theta$ autour de la vraie valeur $\theta$ :<br>[-12pt] 
		<span class="dmath">$\displaystyle MSE(\hat \theta) = \esp{\big( \hat \theta - \theta \big)^{2}}.$</span>

</div>

---
title: "Variance d'estimation"
layout: cpe
---

<h1 class="ftitle">Variance d'estimation</h1>

<div class="box box-idee">

<div class="box-title">Idee</div>

En moyenne, $\hat \theta$ devrait être proche de $\theta$, i.e. $\esp{\hat \theta} \approx \theta$

</div>

	

<div class="box box-definition">

<div class="box-title">Variance de l'estimateur</div>

La **variance de l’estimateur** quantifie la dispersion des valeurs estimées $\hat \theta$ autour de leur moyenne $\esp{\hat \theta}$ :<br>[-15pt] 
		<span class="dmath">$\displaystyle \var{\hat \theta} = \esp{\left( \hat \theta - \esp{\hat \theta} \right)^{2}} =  \esp{\hat \theta^2} - \esp{\hat \theta}^2 .$</span>

</div>

 
	
	

<div class="box box-thm">

<div class="box-title">Thm</div>

Si l'estimateur est non biaisé, $MSE(\hat \theta) = \var{\hat \theta}$.

</div>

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
title: "Précision d'estimation"
layout: cpe
---

<h1 class="ftitle">Précision d'estimation</h1>

<div class="box box-idee">

<div class="box-title">Idee</div>

On voudrait un score unique comparant le biais et la variance

</div>

	
	

<div class="box box-definition">

<div class="box-title">Précision d’estimation</div>

La **précision d’estimation** $\varepsilon_{\hat \theta}$ de l'estimateur du paramètre $\theta$ est définie par <br>[-10pt] <span class="dmath">$\displaystyle \varepsilon_{\hat \theta} 
		= \dfrac{\var{estimation}}{\esp{estimation}^2} 
		= \dfrac{\var{\hat \theta}}{\esp{\hat \theta}^2}.$</span>

</div>

	
	

<div class="box box-thm">

<div class="box-title">Thm</div>

Plus $\varepsilon_{\hat \theta}$ est petit, plus la précision est grande.

</div>

---
title: "Résolution spectrale"
layout: cpe
---

<h1 class="ftitle">Résolution spectrale</h1>

› Pour les estimateurs spectraux uniquement :
	
	
	

<div class="box box-definition">

<div class="box-title">Résolution fréquentielle</div>

La **résolution fréquentielle** $\Delta f$ représente l'aptitude à séparer deux composantes fréquentielles proches.

</div>

	› Pour un signal de durée $D$ (limitation par une porte), un ordre de grandeur de la résolution fréquentielle est <span class="dmath">$\displaystyle \Delta f \varpropto \dfrac{1}{D}.$</span>

---
title: "Estimateur idéal"
layout: cpe
---

<h1 class="ftitle">Estimateur idéal</h1>

<div class="box box-important">

<div class="box-title">Important</div>

En général, un **"bon" estimateur** est un estimateur
	

  - (asymptotiquement) non biaisé,
  - de variance faible,
  - avec une précision d'estimation grande (i.e. $\precest{\hat \theta}$ petit),
  - et une résolution fréquentielle petite (si concerné).

</div>

---
title: "Estimation des caractéristiques temporelles"
layout: cpe-section
---

# Estimation des caractéristiques temporelles

---
title: "Estimateur de la DDP"
layout: cpe-section
---

# Estimateur de la DDP

---
title: "page 23"
layout: cpe-page
---

<img :src="`pages/p023.png`" class="fullpage">

---
title: "Estimateur de la DDP"
layout: cpe
---

<h1 class="ftitle">Estimateur de la DDP</h1>

<div class="box box-thm">

<div class="box-title">Biais de l'estimateur de la DDP</div>

**Quand** $\Delta \to 0$, l'estimateur $H_i$ de la DDP  d'un SA $X$ est un **estimateur non biaisé** :
		<span class="dmath">$\displaystyle \biais{H_i} = 0.$</span>

</div>

	
	Voir séance 1 du projet. ∎

---
title: "Estimateur de la DDP"
layout: cpe
---

<h1 class="ftitle">Estimateur de la DDP</h1>

<div class="box box-thm">

<div class="box-title">Variance de l'estimateur de la DDP</div>

La **variance** de l'estimateur de la DDP **tend vers $0$** quand le nombre $n$ d'échantillons disponibles pour le calcul augmente : <br>[-10pt]
		<span class="dmath">$\displaystyle \var{H_i}  = \dfrac{f_X(c_i)}{n \Delta}\left(1 - \Delta f_X(c_i)\right).$</span>

</div>

	
	Voir séance 1 du projet. ∎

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
title: "Estimateur de la moyenne"
layout: cpe-section
---

# Estimateur de la moyenne

---
title: "Estimateur de la moyenne"
layout: cpe
---

<h1 class="ftitle">Estimateur de la moyenne</h1>

\hypXergo
	

<div class="box box-definition">

<div class="box-title">Estimation de la moyenne d’un signal aléatoire</div>

Un estimateur de la moyenne $m_X$ du signal aléatoire $X$ est défini par :
		<span class="dmath">$\displaystyle \hat m_X = \dfrac{1}{N}\dsum_{n=0}^{N-1} X[n].$</span>

</div>

---
title: "Estimateur de la moyenne"
layout: cpe
---

<h1 class="ftitle">Estimateur de la moyenne</h1>

<div class="box box-thm">

<div class="box-title">Biais de l'estimateur de la moyenne</div>

L'estimateur $\hat m_X$ de la moyenne $m_X$ d'un signal aléatoire $X$ est un **estimateur non biaisé** :
			<span class="dmath">$\displaystyle \biais{\hat m_X} = 0.$</span>

</div>

	On a :
	<span class="dmath">$\displaystyle \esp{\hat m_X} =  \esp{\dfrac{1}{N}\dsum_{n=0}^{N-1} X[n]} = \dfrac{1}{N}\dsum_{n=0}^{N-1}\esp{X[n]}.$</span>
	
	Comme \Xn est stationnaire au moins à l'ordre 2, on obtient bien $\esp{\hat m_X} = m_X$. ∎

---
title: "Estimateur de la moyenne"
layout: cpe
---

<h1 class="ftitle">Estimateur de la moyenne</h1>

<div class="box box-thm">

<div class="box-title">Variance de l'estimateur de la moyenne</div>

La **variance** de l'estimateur de la moyenne **tend vers $0$** quand le nombre d'échantillons disponibles pour le calcul augmente : <br>[-10pt]
	<span class="dmath">$\displaystyle \var{\hat m_X}  = \dfrac{\var{X}}{N}$</span>

</div>

{On a :
<span class="dmath">$\displaystyle \var{\hat m_X} 
= \var{ \dfrac{1}{N} \dsum_{n=0}^{N-1} \Xn}
= \dfrac{1}{N^2} \var{\dsum_{n=0}^{N-1} \Xn}.$</span>

Or, les $\Xn$ sont identiquement distribuées et indépendantes, donc par linéarité de la variance :
<span class="dmath">$\displaystyle \var{\hat m_X}  = \dfrac{1}{N^2} \dsum_{n=0}^{N-1} \var{\Xn} = \dfrac{\var{X}}{N} .$</span> <br>[-25pt]∎}

---
title: "Estimateur de la moyenne"
layout: cpe
---

<h1 class="ftitle">Estimateur de la moyenne</h1>

<div class="box box-thm">

<div class="box-title">Précision d'estimation de l'estimateur de la moyenne</div>

<span class="dmath">$\displaystyle \precest{\hat m_X}  = \dfrac{1}{N}\dfrac{\var{X}}{m_X^2} \underset{N \to +\infty}{\to} 0.$</span>

</div>

---
title: "Estimateurs de la fonction d'autocorrélation"
layout: cpe-section
---

# Estimateurs de la fonction d'autocorrélation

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
title: "page 39"
layout: cpe-page
---

<img :src="`pages/p039.png`" class="fullpage">

---
title: "Estimation des caractéristiques spectrales"
layout: cpe-section
---

# Estimation des caractéristiques spectrales

---
title: "Estimateur spectral simple"
layout: cpe-section
---

# Estimateur spectral simple

---
title: "Estimateur simple de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur simple de la DSP</h1>

\hypXergo
	

<div class="box box-idee">

<div class="box-title">Estimateur spectral simple \ensuremath{\sphat[1</div>

(f)}]
		L’**estimateur spectral simple** $\sphat[1](f)$, avec $f$ la la fréquence réduite, est défini par <br>[-10pt] 
		<span class="dmath">$\displaystyle \text{Pour } \vert f \vert \leq \dfrac{1}{2}, \qquad 
		\sphat[1](f) = \TF \big( \autocorrhat[X][k] \big).$</span>

</div>

	
	

- Estimer la fonction d’autocorrélation, puis à en calculer la TF et coûteux
- En utilisant l’estimateur biaisé $\autocorrhat[2]$ de la fonction de corrélation 
  		on peut montrer que <br>[-10pt] 
  		<span class="dmath">$\displaystyle \sphat[1](f)=\dfrac{1}{N}\Bigg|\dsum_{n=0}^{N-1}X[n]e^{-2 i \pi n f}\Bigg|^2 = \dfrac{1}{N} \Bigg| \TF \big( X[n] \big) \Bigg|^2$</span>

---
title: "Estimateur simple de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur simple de la DSP</h1>

\hypXergo
	

<div class="box box-definition">

<div class="box-title">Estimateur spectral simple \ensuremath{\sphat[1</div>

(f)}]
		En pratique, on calcule l’**estimateur spectral simple** $\sphat[1](f)$, avec $f$ la fréquence réduite, à partir de la DSE d'une réalisation de $X$  :<br>[-10pt]
		<span class="dmath">$\displaystyle \sphat[1](f)= \dfrac{1}{N} \Big| \TF \big( X[n] \big) \Big|^2 .$</span>

</div>

---
title: "page 44"
layout: cpe-page
---

<img :src="`pages/p044.png`" class="fullpage">

---
title: "page 45"
layout: cpe-page
---

<img :src="`pages/p045.png`" class="fullpage">

---
title: "Estimateur simple de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur simple de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Variance de l'estimateur spectral simple</div>

En supposant que $X$ est gaussien, centré, et que sa DSPM est à large bande devant $W_B^N(f)$, alors <br>[-10pt]
		<span class="dmath">$\displaystyle \var{\sphat[1](f)} \underset{N\to +\infty}{ \longrightarrow }  \sp[X]^2(f).$</span>

</div>

---
title: "Estimateur simple de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur simple de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Précision d'estimation de l'estimateur spectral simple</div>

La précision d'estimation $\precest{\sphat[1]}$ de l'estimateur spectral simple est donnée par :<br>[-10pt] 
		<span class="dmath">$\displaystyle \precest{\sphat[1]} = \dfrac{ \sp[X]^2(f)} { \Big[ \left(W_B^N \ast \sp[X] \right)(f) \Big]^2} \qquad \underset{N \to +\infty}{\to} 1.$</span>

</div>

	{Quand $N \to +\infty$, le spectre $W_B^N(f)$ de la fenêtre est très étroit, donc
	<span class="dmath">$\displaystyle \esp{\sphat[1](f)} \underset{N\to +\infty}{ \longrightarrow } \sp[X](f).$</span>}
	
	

<div class="box box-important">

<div class="box-title">Important</div>

Cette estimation est donc de très mauvaise qualité.

</div>

---
title: "Estimateur simple de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur simple de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Résolution fréquentielle de l'estimateur spectral simple</div>

Pour la fenêtre de Bartlett, la résolution fréquentielle vérifie : <span class="dmath">$\displaystyle \Delta f \varpropto \dfrac{1}{N}.$</span>

</div>

---
title: "page 49"
layout: cpe-page
---

<img :src="`pages/p049.png`" class="fullpage">

---
title: "Estimateur spectral moyenné"
layout: cpe-section
---

# Estimateur spectral moyenné

---
title: "Estimateur moyenné de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur moyenné de la DSP</h1>

\hypXergo
	
	

<div class="box box-idee">

<div class="box-title">Idee</div>

Pour diminuer la variance, on va **moyenner plusieurs estimations** indépendantes. <br>
		› à partir d'une réalisation, on va créer artificiellement plusieurs réalisations

</div>

	
	

<div class="box box-definition">

<div class="box-title">Estimateur spectral moyenné \ensuremath{\sphat[2</div>

(f)}]
	

  - On divise $X$ en $L$ tronçons $X_\ell$ (consécutifs) de $M$ points
  - On estime la DSPM $\sphat[1]^{(\ell)}(f)$ sur chaque tronçon $\ell$  avec l’estimateur simple $\sphat[1](f)$
  - On moyenne toutes les estimations<br>[-15pt] 
    		<span class="dmath">$\displaystyle \sphat[2](f) = \dfrac{1}{L} \dsum_{\ell=1}^{L}  \dfrac{1}{M} \Big| \TF (X_\ell ) \Big|^2.$</span>

</div>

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
title: "Estimateur moyenné de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur moyenné de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Variance de l'estimateur spectral moyenné</div>

Si les $L$ tronçons sont "non-corrélés" entre eux, alors :<br>[-5pt]
		<span class="dmath">$\displaystyle \var{\sphat[2](f)} \approx \dfrac{1}{L}\var{\sphat[1](f)}  \underset{N\to +\infty}{ \longrightarrow }  \dfrac{\sp[X]^2(f)}{L}  .$</span>

</div>

	

		{On a :
		<span class="dmath">$\displaystyle \var{\sphat[2](f)} = \dfrac{1}{L^2} \dsum_{\ell=1}^L \var{\sphat[1]^{(\ell)}(f)} \approx \dfrac{1}{L}\var{\sphat[1](f)}.$</span> <br>[-25pt]∎}
	
		

<div class="box box-important">

<div class="box-title">Important</div>

Le fait de créer artificiellement $L$ réalisations du signal aléatoire permet donc de faire **diminuer la variance**, d'autant plus que le nombre de tronçons $L$ est important.

</div>

---
title: "page 55"
layout: cpe-page
---

<img :src="`pages/p055.png`" class="fullpage">

---
title: "Estimateur moyenné de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur moyenné de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Précision d'estimation de l'estimateur spectral moyenné</div>

La précision d'estimation $\precest{\sphat[2]}$ de l'estimateur spectral moyenné est donnée par :<br>[-10pt] 
		<span class="dmath">$\displaystyle \precest{\sphat[2]} = \dfrac{1}{L} \dfrac{ \sp[X]^2(f)} {  \Big[ \left(W_B^M \ast \sp[X] \right)(f) \Big]^2} \qquad \underset{N \to +\infty}{\to} \dfrac{1}{L}.$</span>

</div>

---
title: "Estimateur moyenné de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur moyenné de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Résolution fréquentielle de l'estimateur spectral moyenné</div>

Pour la fenêtre de Bartlett, la résolution fréquentielle 
		vérifie <span class="dmath">$\displaystyle \Delta f  \varpropto\dfrac{1}{M}.$</span>

</div>

---
title: "page 58"
layout: cpe-page
---

<img :src="`pages/p058.png`" class="fullpage">

---
title: "Estimateur spectral de Welch"
layout: cpe-section
---

# Estimateur spectral de Welch

---
title: "Estimateur de Welch de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur de Welch de la DSP</h1>

Pour conserver une variance faible et diminuer le biais, il faut
		

- augmenter la taille $M$ des tronçons, pour diminuer le support spectral de la fenêtre;
- choisir une fenêtre qui a un support spectral naturellement restreint.

	
	

<div class="box box-idee">

<div class="box-title">Idee</div>

Deux modifications à la méthode de l'estimateur moyenné  :
	

  - chaque tronçon de signal est pondéré par une fenêtre $h$,
  - les tronçons peuvent se recouvrir.

</div>

---
title: "Estimateur de Welch de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur de Welch de la DSP</h1>

\hypXergo
	

<div class="box box-definition">

<div class="box-title">Estimateur spectral de Welch \ensuremath{\sphat[3</div>

(f)}]
	

  - On divise $X$ en $L$ tronçons $X_\ell$ (consécutifs) de $M$ points  **qui se recouvrent**
  - **On pondère chaque tronçon $X_\ell$ par une fenêtre $h^M[m]$ de taille $M$**
  - On estime la DSPM $\sphat[1]^{(\ell)}(f)$ sur chaque tronçon $\ell$  avec l’estimateur simple $\sphat[1](f)$
  - On moyenne toutes les estimations<br>[-15pt] 
    		<span class="dmath">$\displaystyle \sphat[3](f) = \dfrac{1}{L} \dsum_{\ell=1}^{L}  \dfrac{1}{Mu}\Big| \TF (h^M \times X_\ell) \Big|^2,$</span>
    		<br>[-15pt]
    		où $u = \dfrac{1}{M} \dsum_{m=0}^{M-1} {\left( h^M \right)}^2[m]$ dépend de la fenêtre choisie.

</div>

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
title: "Estimateur de Welch de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur de Welch de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Variance de l'estimateur spectral de Welch</div>

En supposant que $X$ est gaussien, centré, blanc, et s'il n'y a pas de recouvrements, <br>[-10pt]
		<span class="dmath">$\displaystyle \var{\sphat[3](f)} \approx \dfrac{1}{L}\var{\sphat[1](f)}  \underset{N\to +\infty}{ \longrightarrow }  \dfrac{\sp[X]^2(f)}{L}  .$</span>

</div>

---
title: "Estimateur de Welch de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur de Welch de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Précision d'estimation de l'estimateur spectral de Welch</div>

Si $\sp[X](f)$ est plat dans la bande de $W^M$, la précision d'estimation $\precest{\sphat[3]}$ de l'estimateur spectral de Welch vérifie :<br>[-10pt] 
		<span class="dmath">$\displaystyle \precest{\sphat[2]}  \underset{N \to +\infty}{\to} \dfrac{1}{L}.$</span>

</div>

---
title: "Estimateur de Welch de la DSP"
layout: cpe
---

<h1 class="ftitle">Estimateur de Welch de la DSP</h1>

<div class="box box-thm">

<div class="box-title">Résolution fréquentielle de l'estimateur spectral de Welch</div>

Pour une fenêtre de pondération rectangulaire de largeur $M$, $W^M$ s’identifie à $W_B^M(f)$, et <span class="dmath">$\displaystyle \Delta f \varpropto \dfrac{1}{M}.$</span>

</div>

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
title: "page 70"
layout: cpe-page
---

<img :src="`pages/p070.png`" class="fullpage">
