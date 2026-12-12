---
title: "Random Signal Processing"
collection: teaching
year: "Graduate course"
permalink: /teaching/CPE/random-signals
institution: "CPE Lyon - PSM"
program: "Common core ETI/PSM, 4th year (S7)"
date: 2025-09-01
location: "Lyon, France"
visible: true
knowledge: signaux_aleatoires
description: Characterization, estimation and filtering of random signals (probability recap, stationarity and ergodicity, power spectral density, noise, estimators, matched filter and Wiener filter).
---

This module is co-taught with Marion Foare. The lecture slides are in French.

<p style="margin-bottom: 0;"><strong>Content</strong>:</p>
1. [Slides](#slides)
2. [Project](#project)

## Slides <a name="slides"></a>

(Use the arrow keys to navigate and `o` for the slide overview.)

* [Introduction]({{ site.baseurl }}/courses/CPE/ms5/introduction/) <i class="fa fa-external-link" aria-hidden="true"></i>: what a signal is, morphological, energetic and phenomenological classifications, physical origins of noise (thermal and shot noise), and a recap of continuous probability (random variables, probability density, change of variable).
* [Characterization of random signals]({{ site.baseurl }}/courses/CPE/ms5/caracterisation/) <i class="fa fa-external-link" aria-hidden="true"></i>: statistical characterization (amplitude PDF, moments), stationarity and ergodicity, frequency analysis, white and colored noise, signal-to-noise ratio, and the output of a filter.
* [Estimation]({{ site.baseurl }}/courses/CPE/ms5/estimation/) <i class="fa fa-external-link" aria-hidden="true"></i>: performance measures of an estimator, estimation of the PDF, mean and autocorrelation function, and spectral estimators (simple, averaged, Welch).
* [Filtering]({{ site.baseurl }}/courses/CPE/ms5/filtrage/) <i class="fa fa-external-link" aria-hidden="true"></i>: detection of a signal buried in noise with the matched filter, and optimal Wiener filtering (orthogonality principle, continuous- and discrete-time Wiener filters).

## Project <a name="project"></a>

The PSM students end the module with a project (the ETI project is different) carried out in pairs during four 4-hour sessions, in Python. It follows the processing chain of a real signal acquired with a STM32 microcontroller:

1. **Acquisition and estimation of the probability density function (PDF)**: theoretical study of the estimator, in-silico analysis on a laboratory case, then in-situ statistical characterization of the noise of the conditioning circuit.
2. **Estimation of the mean power spectral density**: comparative study of spectral estimators and spectral characterization of the circuit noise.
3. **Detection of a signal buried in noise**: matched filter, detection performance, denoising of the transmitted signal and effect of the transmission noise on the accuracy.

**Assessment**: a quiz (which can be raised by a peer evaluation) and a 10-minute oral presentation following an imposed template (one context slide, one summary slide as a mind map, and one or two slides per processing step).

Resources given to the students (the subject is in French):
* Project subject (2025-2026): [sujet_projet_2526.pdf]({{ '/files/teaching/2025_random_signals/sujet_projet_2526.pdf' | relative_url }})
* Notebook template of the theoretical part: [Template.ipynb]({{ '/files/teaching/2025_random_signals/Template.ipynb' | relative_url }})
* Oral presentation template: [Template_Restitution.pptx]({{ '/files/teaching/2025_random_signals/Template_Restitution.pptx' | relative_url }})
* Code to complete and run: [scope_TSA.py]({{ '/files/teaching/2025_random_signals/scope_TSA.py' | relative_url }}), [main.py]({{ '/files/teaching/2025_random_signals/main.py' | relative_url }}) and [requirements.txt]({{ '/files/teaching/2025_random_signals/requirements.txt' | relative_url }})