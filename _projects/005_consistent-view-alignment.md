---
title: Consistent View Alignment Improves Foundation Models for 3D Medical Image Segmentation
date: 2025-09-17
categories:
  - publication
publication_order: 5
authors: P. Vaish, F. Meister, T. Heimann, C. Brune, J. M. Wolterink
venue: Preprint · 2025
thumbnail: cva.jpg
alt: Two brain MRI views with coloured regions showing where crops overlap.
description: Consistent View Alignment teaches 3D models to recognise the same anatomy in different views
  of a scan.

links:
  - label: Paper
    url: https://arxiv.org/abs/2509.13846
  - label: Code & weights
    url: https://github.com/Tenbatsu24/LatentCampus
  - label: SSL3D results
    url: https://ssl3d-challenge.dkfz.de/leaderboard

selected: 2
short_title: Consistent View Alignment
selected_venue: Preprint · 2025
selected_summary: We trained 3D models to recognise the same anatomy across overlapping crops of a scan.
  Our team won the FOMO25 Open Track and placed first with Primus-M and second with ResEnc-L in SSL3D.
selected_links:
  - label: Paper
    url: https://arxiv.org/abs/2509.13846
  - label: Code & weights
    url: https://github.com/Tenbatsu24/LatentCampus
  - label: FOMO25
    url: https://fomo25.github.io/results
  - label: SSL3D
    url: https://ssl3d-challenge.dkfz.de/leaderboard

software: 2
software_title: LatentCampus
software_summary: Training code and weights for Consistent View Alignment, including our FOMO25 and SSL3D
  challenge submissions.
software_links:
  - label: Code & weights
    url: https://github.com/Tenbatsu24/LatentCampus
  - label: Paper
    url: https://arxiv.org/abs/2509.13846
---

## Overview

Two crops from the same medical volume can show entirely different anatomy. Treating them as a matching pair can teach a model to associate unrelated structures.

## Method

**Consistent View Alignment (CVA)** uses the coordinates of overlapping crops to identify corresponding regions. We train the model to produce consistent features for patches that show the same anatomy.

## Results

CVA improved downstream 3D medical image segmentation. Our team, LatentCampus, placed first with Primus-M and second with ResEnc-L in the MICCAI 2025 SSL3D challenge. We also won the [FOMO25 Open Track](https://fomo25.github.io/results).
