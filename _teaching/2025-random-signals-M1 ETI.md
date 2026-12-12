---
title: "Random Signal Processing"
collection: teaching
year: "Graduate course"
permalink: /teaching/CPE/random-signals
institution: "CPE Lyon - ETI"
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
2. [Project](#project-eti)

## Slides <a name="slides"></a>

(Use the arrow keys to navigate and `o` for the slide overview.)

* [Introduction]({{ site.baseurl }}/courses/CPE/ms5/introduction/) <i class="fa fa-external-link" aria-hidden="true"></i>: what a signal is, morphological, energetic and phenomenological classifications, physical origins of noise (thermal and shot noise), and a recap of continuous probability (random variables, probability density, change of variable).
* [Characterization of random signals]({{ site.baseurl }}/courses/CPE/ms5/caracterisation/) <i class="fa fa-external-link" aria-hidden="true"></i>: statistical characterization (amplitude PDF, moments), stationarity and ergodicity, frequency analysis, white and colored noise, signal-to-noise ratio, and the output of a filter.
* [Estimation]({{ site.baseurl }}/courses/CPE/ms5/estimation/) <i class="fa fa-external-link" aria-hidden="true"></i>: performance measures of an estimator, estimation of the PDF, mean and autocorrelation function, and spectral estimators (simple, averaged, Welch).
* [Filtering]({{ site.baseurl }}/courses/CPE/ms5/filtrage/) <i class="fa fa-external-link" aria-hidden="true"></i>: detection of a signal buried in noise with the matched filter, and optimal Wiener filtering (orthogonality principle, continuous- and discrete-time Wiener filters).

## Project <a name="project-eti"></a>

The ETI project is different from the PSM one. It is carried out in pairs over six sessions, in Python, and consists of studying a complete **digital transmission chain** for a signal chosen among four contexts:

1. renewable energy siting: transmission of wind-speed measurements over a satellite link;
2. remote EEG monitoring: transmission of an EEG signal over WiFi;
3. concert recording: improving the audio quality of a recording sent through a cable;
4. proof of concept of an autonomous garden-maintenance robot: transmission of environmental sensor data over Bluetooth.

The sessions follow the chain: binarization and binary frequency-shift keying (FSK) modulation, estimation of the probability density function (in-silico and in-situ), estimation of the mean power spectral density, detection of the signal buried in the transmission noise with the matched filter and decoding, AR (autoregressive) linear prediction of order M, and finally the production of the deliverables.

Resources given to the students:
* Notebook template: [Template.ipynb]({{ '/files/teaching/2025_random_signals/eti/Template.ipynb' | relative_url }})
* Oral presentation template: [Template_Restitution.pptx]({{ '/files/teaching/2025_random_signals/eti/Template_Restitution.pptx' | relative_url }})
