---
theme: default
title: "Signaux aléatoires - Filtrage"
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

<div class="ab" style="left:100px;top:394px;width:774px;height:198px;padding:10px 14px;"><div style="font-size:35px;font-weight:bold;color:#463F5F;line-height:1.2">Traitement des Signaux Aléatoires</div><div style="font-size:26px;color:#0BBBEF;margin-top:6px">Filtrage</div><div style="font-size:22px;color:#0BBBEF">S7  ·  theyear  - advanceyear by 1 theyear</div><div style="font-size:20px;color:#0BBBEF;text-align:right;margin-top:14px">Marion Foare, Arthur Gautheron</div></div>

---
title: "Filtrage adapté : détection d'un signal noyé dans un bruit"
layout: cpe-section
---

# Filtrage adapté : détection d'un signal noyé dans un bruit

---
title: "Problème de détection"
layout: cpe-section
---

# Problème de détection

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
title: "page 9"
layout: cpe-page
---

<img :src="`pages/p009.png`" class="fullpage">

---
title: "Approches naïves de détection"
layout: cpe-section
---

# Approches naïves de détection

---
title: "Approches naïves de détection"
layout: cpe
---

<h1 class="ftitle">Approches naïves de détection</h1>

\quest  On cherche la présence du motif \st dans l'observation \Xt

- **intercorrélation** : mesure la similarité entre 2 signaux
- corréler les signaux **dans le bon ordre**

**Hypothèse supplémentaire : **

- le bruit \Bt est ergodique et non périodique,
- on s'intéresse à une réalisation \xt du signal observé \Xt,
- et une réalisation \bt du bruit \Bt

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
title: "Détection par filtrage adapté (*matched filter*)"
layout: cpe-section
---

# Détection par filtrage adapté (*matched filter*)

---
title: "Détection par filtrage adapté"
layout: cpe
---

<h1 class="ftitle">Détection par filtrage adapté</h1>

<div class="box box-idee">

<div class="box-title">Idee</div>

Corréler avec **un motif** particulier

</div>

<div class="box box-definition">

<div class="box-title">Filtrage adapté</div>

Méthode de détection permettant de maximiser le **Rapport Signal sur Bruit (SNR)** en sortie de filtre.

</div>

› Utilisation de la connaissance que l'on a :

- du motif \st que l'on cherche à détecter
- des propriétés du bruit \Bt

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
title: "Filtrage adapté : en présence d'un bruit blanc"
layout: cpe
---

<h1 class="ftitle">Filtrage adapté : en présence d'un bruit blanc</h1>

**\Bt bruit blanc.**

- DSP constante :  <span class="dmath">$\displaystyle \sp[B](\nu) \equiv \Gamma_0$</span>

**Puissance en sortie de filtre.**

<div class="box box-block">

<div class="box-title">-,teachersWoProofs</div>

<span class="dmath">$\displaystyle \begin{aligned}\Pm[B_h] 
	&= \autocorr[B_h](0)\\
	&= \dint_\R \sp[B_h](\nu) d\nu\\
	&= \dint_\R \vert H(\nu)\vert^2 \sp[B](\nu) d\nu\\
	&=\Gamma_0  \dint_\R \vert H(\nu)\vert^2 d\nu\end{aligned}$</span>

</div>

<div class="box box-block">

<div class="box-title">teachersWoProofs</div>

</div>

---
title: "Filtrage adapté : en présence d'un bruit blanc"
layout: cpe
---

<h1 class="ftitle">Filtrage adapté : en présence d'un bruit blanc</h1>

**SNR en sortie de filtre.**
<span class="dmath">$\displaystyle \eta = \dfrac{P_{s_h}(t_0)}{\Pm[B_h]} = \dfrac{\left\vert \dint_\R H(\nu) S(\nu) e^{2 i \pi \nu t_0} d\nu \right\vert^2}{\Gamma_0  \dint_\R \vert H(\nu)\vert^2 d\nu}$</span>

**Gain $H(\nu)$ maximisant le SNR.** On utilise l'inégalité de Schwarz :
<span class="dmath">$\displaystyle \dfrac{\left \vert \dint_\R F(x) G^\ast(x) dx \right\vert ^2}{\dint_\R \vert F(x) \vert^2 dx} \leq \dint_\R \vert G(x) \vert^2 dx,$</span>

qui atteint sa borne quand $F(x) = k_1 G(x)$

---
title: "Filtrage adapté : en présence d'un bruit blanc"
layout: cpe
---

<h1 class="ftitle">Filtrage adapté : en présence d'un bruit blanc</h1>

**Gain $H(\nu)$ maximisant le SNR.**

Par identification : 

- au dénominateur : 

  <div class="box box-block">

  <div class="box-title">-,teachersWoProofs</div>

  <span class="dmath">$\displaystyle F(\nu) = \sqrt{\Gamma_0} H(\nu)$</span>

  </div>
- au numérateur, $F(\nu) G^\ast(\nu) = H(\nu) S(\nu) e^{2 i \pi \nu t_0}$, et donc 

  <div class="box box-block">

  <div class="box-title">-,teachersWoProofs</div>

  <span class="dmath">$\displaystyle G^\ast(\nu) = \dfrac{1}{\sqrt{\Gamma_0}} S(\nu) e^{2 i \pi \nu t_0}$</span>

  </div>

---
title: "Filtrage adapté : en présence d'un bruit blanc"
layout: cpe
---

<h1 class="ftitle">Filtrage adapté : en présence d'un bruit blanc</h1>

**Gain $H(\nu)$ maximisant le SNR.**

Le max du SNR est atteint quand $F(x) = k_1 G(x)$, ie :

<div class="box box-block">

<div class="box-title">-,teachersWoProofs</div>

<span class="dmath">$\displaystyle F(\nu) = \sqrt{\Gamma_0} H_{opt}(\nu) = k_1. \dfrac{1}{\sqrt{\Gamma_0}} S^\ast(\nu) e^{-2 i \pi \nu t_0}$</span>

</div>

<div class="box box-block">

<div class="box-title">teachersWoProofs</div>

</div>

Dans ce cas, le SNR vaut :
<span class="dmath">$\displaystyle \eta_{max} = \dint_\R  \vert G(\nu) \vert^2 d\nu = \dfrac{1}{\Gamma_0} \dint_\R  \vert S^\ast(\nu) e^{2 i \pi \nu t_0} \vert^2 d\nu =  \dfrac{\dint_\R  \vert S^\ast(\nu) \vert^2 d\nu}{\Gamma_0} = \dfrac{\E[s]}{\Gamma_0}$</span>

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
