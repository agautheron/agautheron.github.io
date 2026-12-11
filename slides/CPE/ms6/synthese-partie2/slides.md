---
theme: default
title: "Synthèse de filtres numériques - Partie 2"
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

<div class="ab" style="left:100px;top:394px;width:774px;height:198px;padding:10px 14px;"><div style="font-size:35px;font-weight:bold;color:#463F5F;line-height:1.2">Synthèse de filtres numériques</div><div style="font-size:26px;color:#0BBBEF;margin-top:6px">Partie 2</div><div style="font-size:22px;color:#0BBBEF">4PSM - S8  ·  2024 - 2025</div><div style="font-size:20px;color:#0BBBEF;text-align:right;margin-top:14px">Arthur Gautheron</div></div>

---
title: "page 2"
layout: cpe-page
---

<img :src="`pages/p002.png`" class="fullpage">

---
title: "Introduction"
layout: cpe
---

<h1 class="ftitle">Introduction</h1>

<div class="box box-block">

<div class="box-title">Objectifs de la synthèse</div>

- Définir pleinement le filtre à partir du profil fréquentiel désiré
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
  - À choisir en fonction des caractéristiques souhaitées
			

        - allure de la phase, complexité d'implémentation, sélectivité fréquentielle, …

</div>

---
title: "Synthèse des filtres à réponse impulsionnelle infinie"
layout: cpe-section
---

# Synthèse des filtres à réponse impulsionnelle infinie

---
title: "Introduction"
layout: cpe
---

<h1 class="ftitle">Introduction</h1>

<div class="box box-block">

<div class="box-title">Comportement de la phase</div>

- Les filtres RIF dont la RI est (anti)-symétrique ont une phase linéaire
  - Un filtre à phase linéaire impose que :
    			<span class="dmath">$\displaystyle H(z) = z^{-N}H(z^{-1})$</span>
  - Il devrait donc contenir l'inverse de chaque zéro/pôle
  - Les filtres IIR ne peuvent avoir une phase linéaire car perte de la stabilité

</div>

---
title: "Synthèse des filtres à réponse impulsionnelle infinie"
layout: cpe
---

<h1 class="ftitle">Synthèse des filtres à réponse impulsionnelle infinie</h1>

<div class="box box-block">

<div class="box-title">Appui sur le filtrage analogique (IIR)</div>

- Cadre théorique développé en synthèse de filtres analogiques
  - Démarche pour générer un filtre IIR numérique :
			

        - définir la fonction de transfert analogique
        - conversion du filtre dans le domaine discret

</div>

---
title: "Rappels sur les filtres IIR analogiques"
layout: cpe-section
---

# Rappels sur les filtres IIR analogiques

---
title: "Rappels sur les filtres IIR analogiques"
layout: cpe
---

<h1 class="ftitle">Rappels sur les filtres IIR analogiques</h1>

<div class="box box-block">

<div class="box-title">Fonction de transfert</div>

- Un filtre analogique est décrit par sa fonction de transfert :
    			<span class="dmath">$\displaystyle H_a(p) = \dfrac{\sum_{l=0}^{M}\beta_l p^{l}}{\sum_{k=0}^{N}\alpha_k p^{k}}$</span>
    			où les coefficients $\beta_l$ et $\alpha_k$ sont les coefficients du filtre

</div>

---
title: "Rappels sur les filtres IIR analogiques"
layout: cpe
---

<h1 class="ftitle">Rappels sur les filtres IIR analogiques</h1>

<div class="box box-block">

<div class="box-title">Fonction de transfert</div>

- La réponse impulsionnelle est reliée à la fonction de transfert par la transformée de Laplace :
    			<span class="dmath">$\displaystyle H_a(p) = \int_{-\infty}^{\infty}h(t)e^{-pt}dt  \qquad \text{ avec } p \in \mathbb{C}, \text{ et } p = \sigma + i \omega$</span>
  - Une transformée de Laplace est accompagnée de son domaine de convergence :
    			<span class="dmath">$\displaystyle D = \lbrace p \in \mathbb{C} : \sigma_1 < \Re(p) < \sigma_2 \rbrace$</span>

</div>

---
title: "Rappels sur les filtres IIR analogiques"
layout: cpe
---

<h1 class="ftitle">Rappels sur les filtres IIR analogiques</h1>

<div class="box box-block">

<div class="box-title">Fonction de transfert et causalité</div>

- Le domaine de convergence de $H_a(p)$ permet de caractériser la causalité du signal $s(t)$ :
    			<span class="dmath">$\displaystyle \begin{aligned}D = \lbrace p : \Re(p) > \sigma_1 \rbrace & \Leftrightarrow \text{ le filtre est causal } \\
				D = \lbrace p : \Re(p) < \sigma_2 \rbrace & \Leftrightarrow \text{ le filtre est anti-causal } \\
				D = \lbrace p : \sigma_1 < \Re(p) < \sigma_2 \rbrace & \Leftrightarrow \text{ le filtre est non-causal }\end{aligned}$</span>

</div>

---
title: "Rappels sur les filtres IIR analogiques"
layout: cpe
---

<h1 class="ftitle">Rappels sur les filtres IIR analogiques</h1>

<div class="box box-block">

<div class="box-title">Gain complexe</div>

- Le gain complexe peut se dériver de la fonction de transfert en posant $p = 2i\pi \nu$ :
    			<span class="dmath">$\displaystyle H_a(\nu) = \int_{-\infty}^{\infty}h(t)e^{-2i\pi \nu t}dt$</span>
  - Le gain complexe, s'il existe, correspond aux valeurs de $H_a(p)$ situées sur l'axe imaginaire
  - Le gain complexe correspond à la TF de la RI

</div>

---
title: "Rappels sur les filtres IIR analogiques"
layout: cpe
---

<h1 class="ftitle">Rappels sur les filtres IIR analogiques</h1>

<div class="box box-block">

<div class="box-title">Équation différentielle à coefficients constants</div>

- La relation temporelle entre l'entrée $x(t)$ et la sortie du filtre $y(t)$ est donnée par l'équation différentielle suivante : 
    			<span class="dmath">$\displaystyle \sum_{k=0}^{N}\alpha_k \dfrac{d^ky(t)}{dt^k} = \sum_{l=0}^{M}\beta_l \dfrac{d^lx(t)}{dt^l}$</span>
  - Ce qui fait le lien avec l'expression précédente :
  - <span class="dmath">$\displaystyle H_a(p) = \dfrac{\sum_{l=0}^M \beta_l p^l}{\sum_{k=0}^N \alpha_k p^k}$</span>

</div>

---
title: "Rappels sur les filtres IIR analogiques"
layout: cpe
---

<h1 class="ftitle">Rappels sur les filtres IIR analogiques</h1>

<div class="box box-block">

<div class="box-title">Fonction de transfert et stabilité</div>

- Un filtre est stable ssi le domaine de convergence de sa fonction de transfert contient l'axe imaginaire
  - Un filtre est stable ssi sa réponse impulsionnelle admet une transformée de Fourier
  - Un filtre causal est stable si tous ses pôles sont à partie réelle strictement négative
  -

</div>

---
title: "Familles de filtres analogiques"
layout: cpe-section
---

# Familles de filtres analogiques

---
title: "Familles de filtres analogiques"
layout: cpe
---

<h1 class="ftitle">Familles de filtres analogiques</h1>

<div class="box box-block">

<div class="box-title">Caractéristiques</div>

- Grandes familles de filtres aux caractéristiques bien établies
  - Le compromis sera généralement fait entre :
			

        - l'ordre du filtre (complexité d'implémentation)
        - la largeur des bandes de transition
        - l'amplitude des rebonds dans les bandes fréquentielles définies
        - l'allure de la phase en bande passante

</div>

---
title: "Familles de filtres analogiques"
layout: cpe
---

<h1 class="ftitle">Familles de filtres analogiques</h1>

<div class="box box-block">

<div class="box-title">Filtres de Butterworth</div>

- Filtres tout-pôles dont le module du gain complexe au carré est :
    			<span class="dmath">$\displaystyle |H(\nu)|^2 = \dfrac{1}{1 + \epsilon^2\left( \dfrac{\nu}{\nu_p}\right) ^{2N}} = \dfrac{1}{1 + \left( \dfrac{\nu}{\nu_c}\right) ^{2N}}$</span>
  - $\nu_p$ est la fréquence à laquelle $|H(\nu_p)| = \frac{1}{\sqrt{1+\epsilon^2}}$
  - Elle marque généralement la borne supérieure de la bande passante (pour $\epsilon = 1$, $\nu_p = \nu_c$)

</div>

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
title: "Familles de filtres analogiques"
layout: cpe
---

<h1 class="ftitle">Familles de filtres analogiques</h1>

<div class="box box-block">

<div class="box-title">Filtres de Tchebychev - type I</div>

- Filtre tout-pôle dont le module du gain complexe au carré est donné par :
    			<span class="dmath">$\displaystyle |H(\nu)|^2 = \dfrac{1}{1 + \epsilon^2T_N^2\left( \dfrac{\nu}{\nu_p}\right)}$</span>
    			où $T_N$ le polynôme de Tchebychev d'ordre $N$ (pour lequel $T_N(1) = 1$ pour tout $N$)
  - $\epsilon$ gère l'amplitude des oscillations en bande passante
  - Oscillations d'amplitude constante dans la bande passante et une amplitude monotone en bande atténuée

</div>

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
title: "Familles de filtres analogiques"
layout: cpe
---

<h1 class="ftitle">Familles de filtres analogiques</h1>

<div class="box box-block">

<div class="box-title">Filtres de Tchebychev - type II</div>

- Filtre ARMA dont le module du gain complexe au carré est donné par :
    			<span class="dmath">$\displaystyle |H(\nu)|^2 = \dfrac{1}{1 + \dfrac{1}{\epsilon^2 T_N^2(\frac{\nu_p}{\nu})}}$</span>
  - $\epsilon$ gère l'amplitude des oscillations en bande atténuée
  - Amplitude monotone en bande passante et oscillations d'amplitude constante en bande atténuée

</div>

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
title: "Familles de filtres analogiques"
layout: cpe
---

<h1 class="ftitle">Familles de filtres analogiques</h1>

<div class="box box-block">

<div class="box-title">Filtres elliptiques</div>

- Filtres ARMA dont le module au carré du gain complexe est :
    			<span class="dmath">$\displaystyle |H(\nu)|^2 = \dfrac{1}{1 + \epsilon^2 U_N (\frac{\nu}{\nu_p})}$</span>
    			où $U_N(x)$ est la fonction elliptique de Jacobi d'ordre $N$.
  - $\epsilon$ est relié directement à l'amplitude des oscillations en bande passante
  - Oscillations dans les bandes passantes et atténuées

</div>

---
title: "Familles de filtres analogiques"
layout: cpe
---

<h1 class="ftitle">Familles de filtres analogiques</h1>

<div class="box box-block">

<div class="box-title">Filtres elliptiques</div>

- Les oscillations étant réparties dans les bandes passantes et atténuées $\rightarrow$ écart réduit par rapport au gabarit de filtre idéal
  - Ordre nécessaire inférieur à caractéristiques égales
  - Autrement dit, à ordre et amplitude d'oscillations équivalents, la bande de transition est plus restreinte

</div>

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
title: "Familles de filtres analogiques"
layout: cpe
---

<h1 class="ftitle">Familles de filtres analogiques</h1>

<div class="box box-block">

<div class="box-title">Filtres de Bessel</div>

- Filtres tout-pôles dont la fonction de transfert est de la forme :
    			<span class="dmath">$\displaystyle H(p) = \dfrac{1}{\sum_{k=0}^{N}a_k p^k}$</span>
    			où les coefficients $a_k$ sont définis tels que :
    			<span class="dmath">$\displaystyle a_k = \dfrac{(2N - k)!}{2^{N-1}k!(N-k)!} \qquad \text{pour } 0 \leq k \leq N$</span>
  - Ils possèdent une phase linéaire dans la bande passante
  - Au prix d'une largeur de transition plus large

</div>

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
title: "Conditions sur la conversion analogique/numérique"
layout: cpe-section
---

# Conditions sur la conversion analogique/numérique

---
title: "Conditions sur la conversion analogique/numérique"
layout: cpe
---

<h1 class="ftitle">Conditions sur la conversion analogique/numérique</h1>

<div class="box box-block">

<div class="box-title">Contraintes</div>

- Plusieurs méthodes pour la conversion d'un filtre IIR analogique en numérique
  - Important de \ctwo{préserver le profil fréquentiel analogique dans le domaine discret}
  - Fondamental que la \ctwo{propriété de stabilité soit conservée}

</div>

---
title: "Conditions sur la conversion analogique/numérique"
layout: cpe
---

<h1 class="ftitle">Conditions sur la conversion analogique/numérique</h1>

<div class="box box-block">

<div class="box-title">Conditions de stabilité (analogique)</div>

- Pour qu’un filtre analogique soit réalisable en pratique, il faut qu’il soit \ctwo{causal et stable}
  - \ctwo{Tous ses pôles doivent être à partie réelle strictement négative}

</div>

	
	

<div class="box box-block">

<div class="box-title">Conditions de stabilité (numérique)</div>

- Un filtre causal numérique est stable si tous ses pôles sont contenus dans le cercle unité

</div>

---
title: "Conditions sur la conversion analogique/numérique"
layout: cpe
---

<h1 class="ftitle">Conditions sur la conversion analogique/numérique</h1>

<div class="box box-thm">

<div class="box-title">Thm</div>

{Principe de la conversion analogique/numérique}
	

  - \ctwo{L'axe imaginaire du plan de Laplace doit correspondre au cercle unité dans le plan de la TZ} $\rightarrow$ correspondance des gains complexes
  - \ctwo{La partie gauche du plan complexe de Laplace (à partie réelle négative) corresponde à l'intérieur du cercle unité dans le plan de la TZ} $\rightarrow$ conservation de la stabilité

</div>

---
title: "page 38"
layout: cpe-page
---

<img :src="`pages/p038.png`" class="fullpage">

---
title: "Transformée bilinéaire"
layout: cpe-section
---

# Transformée bilinéaire

---
title: ""
layout: cpe
---

<h1 class="ftitle"></h1>

\frametitle{Transformée bilinéaire}

<div class="box box-block">

<div class="box-title">Principe</div>

- La transformation bilinéaire permet de passer d'une représentation continue à une représentation discrète d'un filtre
  - Elle repose sur l'approximation d'une intégrale par la méthode des trapèzes

</div>

---
title: ""
layout: cpe
---

<h1 class="ftitle"></h1>

\frametitle{Transformée bilinéaire}

<div class="box box-block">

<div class="box-title">Principe</div>

- Considérons la relation qui représente l'équation différentielle d'un filtre intégrateur :
    		<span class="dmath">$\displaystyle \begin{aligned}y'(t) = x(t)\end{aligned}$</span>
  - La fonction de transfert correspondante est :
    		<span class="dmath">$\displaystyle H_a(p) = \frac{1}{p}$</span>
  - Pour approcher une solution, on considère l'expression (générale) suivante :
    		<span class="dmath">$\displaystyle \begin{aligned}y(t) = \int_{t_0}^{t}y'(\tau)d\tau + y(t_0)	 = \int_{t_0}^{t}x(\tau)d\tau + y(t_0)\end{aligned}$</span>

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
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-block">

<div class="box-title">Principe</div>

- En réinjectant l'équation \ref{eq:trap} dans \ref{eq:sol}, on obtient :
    		<span class="dmath">$\displaystyle \begin{aligned}y(t) = \frac{t-t_0}{2}\left( x(t) + x(t_0)\right) + y(t_0)\end{aligned}$</span>
  - Considérons que les instants $t_0$ et $t$ correspondent à 2 échantillons temporels successifs distants de $T$ :
    		<span class="dmath">$\displaystyle \begin{aligned}y[n] = \frac{T}{2}\left( x[n] + x[n-1] \right) + y[n-1]\end{aligned}$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-block">

<div class="box-title">Principe</div>

- Le calcul de la transformée en Z de l'équation \ref{eq:yn} donne :
    			<span class="dmath">$\displaystyle \begin{aligned}Y(z) &= \frac{T}{2}\left( X(z) + X(z)z^{-1} \right) + Y(z)z^{-1} \\
				Y(z)(1-z^{-1}) &= X(z)\frac{T}{2}(z^{-1}+1)\\
				H(z) &= \frac{Y(z)}{X(z)} = \frac{T}{2}\frac{z^{-1}+1}{1-z^{-1}}\end{aligned}$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-block">

<div class="box-title">Principe</div>

- Ce calcul nous permet de faire un parallèle entre l'expression de la fonction de transfert analogique :
    			<span class="dmath">$\displaystyle H_a(p) = \frac{1}{p}$</span>
  - Et la fonction de transfert obtenue à partir de l'approximation «  discrète  » de l'intégrale :
    			<span class="dmath">$\displaystyle H(z) = \frac{T}{2}\frac{z^{-1}+1}{1-z^{-1}}$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-thm">

<div class="box-title">Thm</div>

{Transformée bilinéaire}
		

  - La correspondance du plan de Laplace vers le plan de la TZ se fait donc en posant : 
    			<span class="dmath">$\displaystyle \boxed{p = \frac{2}{T}\left(\dfrac{1 - z^{-1}}{1 + z^{-1}}\right)}$</span>
  - C'est la \ctwo{transformation bilinéaire}

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-block">

<div class="box-title">Propriétés</div>

- Établissons maintenant le lien entre les variables $p$ et $z$
  - La variable $p$ du plan de Laplace s'écrit généralement : 
    			<span class="dmath">$\displaystyle p = \sigma + i \omega = \sigma + 2i\pi\nu$</span>
  - La variable $z$ de plan de la TZ est généralement exprimée en coordonnées polaires :
    			<span class="dmath">$\displaystyle z = \rho e^{i\theta} = \rho e^{2i\pi f}$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-block">

<div class="box-title">Propriétés</div>

- La transformée bilinéaire donne :
    			<span class="dmath">$\displaystyle \begin{aligned}p &= \frac{2}{T}\left(\dfrac{1 - z^{-1}}{1 + z^{-1}}\right) = \frac{2}{T}\left(\dfrac{z-1}{z + 1}\right) = \frac{2}{T}\left(\dfrac{\rho e^{2i\pi f}-1}{\rho e^{2i\pi f} + 1}\right)\\
			p &= \frac{2}{T}\left(\dfrac{\rho^2 - 1 + 2i\rho \sin(2\pi f)}{\rho^2 + 1 + 2\rho \cos(2\pi f)}\right) = \sigma + 2i\pi\nu\end{aligned}$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-block">

<div class="box-title">Propriétés</div>

- <span class="dmath">$\displaystyle p = \frac{2}{T}\left(\dfrac{\rho^2 - 1 + 2i\rho \sin(2\pi f)}{\rho^2 + 1 + 2\rho \cos(2\pi f)}\right) = \sigma + 2i\pi\nu$</span>
  - En identifiant parties réelle et imaginaire, on a les analogies suivantes : 
    			<span class="dmath">$\displaystyle \sigma =  \frac{2}{T} \left( \dfrac{\rho^2 - 1}{\rho^2 + 1 + 2\rho \cos(2\pi f)}  \right)$</span>
    			<span class="dmath">$\displaystyle 2\pi\nu =  \frac{2}{T} \left( \dfrac{2\rho \sin(2\pi f)}{\rho^2 + 1 + 2\rho \cos(2\pi f)}  \right)$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-prop">

<div class="box-title">Prop</div>

{Correspondance des caractéristiques}
		

  - <span class="dmath">$\displaystyle \sigma =  \frac{2}{T} \left( \dfrac{\rho^2 - 1}{\rho^2 + 1 + 2\rho \cos(2\pi f)}  \right)$</span>
  - Si $p$ est à partie réelle négative : ($\sigma<0$), impliquant que $\rho < 1$
  - De même, $\sigma>0$ implique que $\rho > 1$
  - \ctwo{La partie gauche (resp. droite) du plan de Laplace correspond à l'intérieur (resp. l'extérieur) du cercle unité dans le plan de la TZ}

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-prop">

<div class="box-title">Prop</div>

{Correspondance des caractéristiques}
		

  - <span class="dmath">$\displaystyle \sigma =  \frac{2}{T} \left( \dfrac{\rho^2 - 1}{\rho^2 + 1 + 2\rho \cos(2\pi f)}  \right)$</span>
  - \ctwo{De plus, si $\sigma = 0$, alors $\rho = 1$ : l'axe imaginaire de plan de Laplace correspond bien au cercle unité du plan de la TZ}
  - Dans ce cas :
    		<span class="dmath">$\displaystyle 2\pi\nu =  \frac{2}{T} \left( \dfrac{2 \sin(2\pi f)}{2 + 2 \cos(2\pi f)}  \right)$</span>
    		<span class="dmath">$\displaystyle \nu =  \frac{1}{\pi T} \left( \dfrac{2 \sin(2\pi f)}{2 + 2 \cos(2\pi f)}  \right)$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-prop">

<div class="box-title">Prop</div>

{Correspondance des fréquences caractéristiques}
		

  - En utilisant les formules trigonométriques de l'angle moitié, on obtient :
    		<span class="dmath">$\displaystyle \nu =  \frac{1}{\pi T} \left( \dfrac{4 \sin(\pi f)\cos(\pi f)}{4 \cos^2(\pi f)}  \right)$</span>
    		Soit :
    		<span class="dmath">$\displaystyle \boxed{ \nu =  \frac{1}{\pi T} \tan(\pi f)}$</span>
    		<span class="dmath">$\displaystyle \boxed{ f =  \frac{1}{\pi} \arctan(\pi\nu T)}$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-block">

<div class="box-title">Propriétés</div>

- Relation non-linéaire entre les deux variables fréquentielles
  - Tout l'intervalle fréquentiel de $\nu$ se projette dans : $-\frac{1}{2} < f < \frac{1}{2}$
  - Le gain numérique sera forcément distordu par la transformation bilinéaire
  - $T$ sera choisi de sorte à obtenir des gains complexes cohérents autour des fréquences critiques (e.g. fréquence de coupure)

</div>

---
title: "page 55"
layout: cpe-page
---

<img :src="`pages/p055.png`" class="fullpage">

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse de filtre passe-bas</div>

- Exemple de transformée bilinéaire pour un filtre de Butterworth
  - On souhaite calculer le gain complexe d'un filtre discret à partir d'un filtre de Butterworth analogique, ayant les caractéristiques suivantes :
	

        - $f_p = 0.1$ fréquence à laquelle le gain perd $\delta_p = 1~dB$
        - $f_a = 0.15$ fréquence à laquelle le gain perd $\delta_a = 15~dB$

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse de filtre passe-bas</div>

- Gain complexe d'un filtre de Butterworth analogique :
    	<span class="dmath">$\displaystyle |H(\nu)|^2 = \dfrac{1}{1 + \left( \dfrac{\nu}{\nu_c}\right) ^{2N}}$</span>
  - Relation entre les grandeurs fréquentielles donnée par la transformée bilinéaire : 
    	<span class="dmath">$\displaystyle |H(f)|^2 = \dfrac{1}{1 + \left( \dfrac{\tan(\pi f)}{\pi T\nu_c}\right) ^{2N}}$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse de filtre passe-bas</div>

- Cherchons maintenant $\nu_c$ et $N$ qui respectent les contraintes imposées :
    	<span class="dmath">$\displaystyle 20\log_{10}(|H(f_p)|) = -\delta_p \qquad \text{et } \qquad 20\log_{10}(|H(f_a)|) = -\delta_a$</span>
    	Ce qui donne : 
    	<span class="dmath">$\displaystyle \left( \dfrac{\tan(\pi f_p)}{\pi T\nu_c}\right)^{2N} = 10^{\frac{\delta_p}{10}} - 1 \qquad \text{et } \qquad  \left( \dfrac{\tan(\pi f_a)}{\pi T\nu_c}\right)^{2N} = 10^{\frac{\delta_a}{10}} - 1$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse de filtre passe-bas</div>

- Valeur de $N$ nécessaire au respect des contraintes : 
    	<span class="dmath">$\displaystyle \left( \dfrac{\tan (\pi f_p)}{\tan(\pi f_a)}\right)^{2N}  = \left(\dfrac{10^{\delta_p/10}-1}{10^{\delta_a/10}-1}\right)$</span>
    	<span class="dmath">$\displaystyle N = \left\lceil \dfrac{1}{2} \dfrac{\log_{10}\left(\dfrac{10^{\delta_p/10}-1}{10^{\delta_a/10}-1}\right)}{\log_{10}\left( \dfrac{\tan (\pi f_p)}{\tan(\pi f_a)}\right)} \right\rceil = 6$</span>

</div>

---
title: "Transformée bilinéaire"
layout: cpe
---

<h1 class="ftitle">Transformée bilinéaire</h1>

<div class="box box-exemple">

<div class="box-title">Synthèse de filtre passe-bas</div>

- Une fois $N$ obtenu, nous pouvons déterminer :
    	<span class="dmath">$\displaystyle \pi T \nu_c = \dfrac{\tan(\pi f_a)}{\left( 10^{\delta_a/10} -1 \right)^{\frac{1}{2N}} }$</span>
  - Le gain complexe discret est en effet donné par :
    	<span class="dmath">$\displaystyle |H(f)|^2 = \dfrac{1}{1 + \left( \dfrac{\tan(\pi f)}{0.38311}\right) ^{12}}$</span>

</div>

---
title: "page 61"
layout: cpe-page
---

<img :src="`pages/p061.png`" class="fullpage">

---
title: "Conclusion"
layout: cpe
---

<h1 class="ftitle">Conclusion</h1>

<div class="box box-block">

<div class="box-title">Filtres RII</div>

- Plus efficace qu'un RIF à caractéristiques équivalentes
  - Utilisation de filtres analogiques bien définis (filtres standard)
  - Pas de phase linéaire possible sur tout l'intervalle
  - Risque d'instabilité dû à la présence de pôles
  - Plus sensible aux erreurs de quantification

</div>

---
title: "Références"
layout: cpe
---

<h1 class="ftitle">Références</h1>

\nocite{Mitra2006,Proakis1996,Gache2018,Rabiner1975}
	\printbibliography
