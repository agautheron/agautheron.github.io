---
title: "3D Reconstruction"
collection: teaching
year: "Graduate course"
permalink: /teaching/CPE/reco3d
institution: "CPE Lyon - ETI"
program: "Majeure IMI, S9 – M2 Eng."
date: 2025-09-01
location: "Lyon, France"
visible: true
knowledge: reconstruction_3d
description: This course introduces the geometry of two views (feature matching, epipolar geometry, rectification) and how it is used to recover the 3D structure of a scene with a stereo pair.
---

This course is part of the module *Acquisition, calibration and 3D reconstruction* of the IMI major. It follows the camera calibration lectures and shows how, once the cameras are known, the structure of a scene can be recovered from two views.

The slides are in French.

<p style="margin-bottom: 0;"><strong>Content</strong>:</p>
1. [Course slides](#slides)
2. [Outline](#outline)
3. [Practical session](#tp)
4. [References](#references)

## Course slides <a name="slides"></a>

* [Open the slides]({{ site.baseurl }}/courses/CPE/reco3d/) <i class="fa fa-external-link" aria-hidden="true"></i> (use the arrow keys to navigate, `o` for the slide overview)

The course is structured as follows:
- 1 Lecture of two hours
- 1 Practical Session of four hours

## Outline <a name="outline"></a>

**Introduction.** Why recovering the structure of a scene from a single view is ambiguous, why two views help (triangulation), and where this fits in the *structure from motion* pipeline (multi-view geometry, then multi-view stereo).

**Correspondence & interest points.**
- *Detection*: what makes a good interest point (repeatability, saliency, compactness, locality), invariance and equivariance, corners and blobs, the Harris corner detector.
- *Description*: raw patches, the SIFT descriptor and its variants (SURF, HOG, GLOH, BRIEF, ORB).
- *Matching*: distance metrics (L1, L2, Hamming), ratio test, evaluation with ROC curves, outlier rejection with cross-check and **RANSAC** (algorithm, number of iterations, size of the minimal sample).

**3D reconstruction.**
- *Epipolar geometry*: baseline, epipoles, epipolar planes and lines, the epipolar constraint, the essential and **fundamental matrices** and their properties.
- *Depth estimation in stereo vision*: image rectification, the "stereo miracle", and the relation between disparity, baseline and depth (and the uncertainty on depth).

## Practical session: stereo visual odometry <a name="tp"></a>

A robot carries a calibrated and rectified stereo system. At a given time, it reconstructs in 3D the points extracted from its environment; it then tracks these points in the image of the next instant and computes its pose with respect to the 3D model built at the previous step.

## References <a name="references"></a>

* R. Hartley and A. Zisserman, *Multiple View Geometry in Computer Vision*, 2nd ed., Cambridge University Press, 2004.
* R. Szeliski, [*Computer Vision: Algorithms and Applications*](https://szeliski.org/Book/), 2nd ed., Springer, 2022.
* D. G. Lowe, *Distinctive image features from scale-invariant keypoints*, International Journal of Computer Vision, 2004.
* M. A. Fischler and R. C. Bolles, *Random sample consensus: a paradigm for model fitting with applications to image analysis and automated cartography*, Communications of the ACM, 1981.
* E. Rublee et al., *ORB: an efficient alternative to SIFT or SURF*, ICCV, 2011.

The course reuses material from Fei-Fei Li (Stanford), Silvio Savarese (Stanford), Kristen Grauman (UT Austin), Noah Snavely (Cornell), Pascal Monasse and Guy Le Besnerais, credited on each slide.
