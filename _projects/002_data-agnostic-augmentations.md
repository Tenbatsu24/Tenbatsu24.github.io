---
title: 'Data-Agnostic Augmentations for Unknown Variations: Out-of-Distribution Generalisation in MRI
  Segmentation'
date: 2025-05-15
categories:
  - publication
publication_order: 6
authors: Mei Vaish, F. Meister, T. Heimann, C. Brune, J. M. Wolterink
venue: MIDL 2025 · PMLR 301
thumbnail: data-agnostic-augmentations.jpg
alt: Feature distributions for cardiac and prostate MRI under different data augmentation methods.
description: Evaluating MixUp and Auxiliary Fourier Augmentation for out-of-distribution generalisation
  in cardiac and prostate MRI segmentation.

links:
  - label: Paper
    url: https://proceedings.mlr.press/v301/vaish26a.html
  - label: Code
    url: https://github.com/miagrouput/augmentations-for-the-unknown
  - label: Models & test data
    url: https://zenodo.org/records/15517159

software: 4
software_title: MRI segmentation under image corruption
software_summary: ACDC-C and P158-C test sets and segmentation checkpoints for studying how image corruptions
  affect cardiac and prostate MRI.
software_links:
  - label: Models & test data
    url: https://zenodo.org/records/15517159
  - label: Code
    url: https://github.com/miagrouput/augmentations-for-the-unknown
  - label: Paper
    url: https://proceedings.mlr.press/v301/vaish26a.html
---

## Overview

MRI segmentation models can lose accuracy when test scans differ from their training data. We studied whether **MixUp** and **Auxiliary Fourier Augmentation (AFA)** could improve robustness without knowing which variations the model would encounter.

## Method

We compared MixUp and AFA with conventional augmentation methods in nnU-Net on cardiac cine MRI and prostate MRI. We then tested each model on scans with a range of simulated image corruptions.

## Results

Both methods improved segmentation on unfamiliar variations. Features from the same tissue class clustered more tightly, and different classes separated more clearly. We released the model checkpoints and the ACDC-C and P158-C test sets.
