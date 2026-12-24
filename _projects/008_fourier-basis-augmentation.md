---
title: 'Fourier-basis Functions to Bridge Augmentation Gap: Rethinking Frequency Augmentation in Image
  Classification'
date: 2024-03-04
categories:
  - publication
publication_order: 8
authors: P. Vaish, S. Wang, N. Strisciuglio
venue: CVPR 2024 · Co-first author
thumbnail: afa.jpg
alt: Examples of visual and Fourier augmentations applied to a photograph of a bull.
description: Auxiliary Fourier augmentation improves image classification under common corruptions and
  distribution shifts.

links:
  - label: Paper
    url: https://arxiv.org/abs/2403.01944
  - label: Code
    url: https://github.com/nis-research/afa-augment
  - label: ImageNet models
    url: https://zenodo.org/records/13755777
  - label: CIFAR-10 models
    url: https://zenodo.org/records/11059640

software: 5
software_title: Auxiliary Fourier Augmentation
software_summary: Code and pretrained models for studying how frequency-based augmentation affects image
  classification on ImageNet and CIFAR-10.
software_links:
  - label: Code
    url: https://github.com/nis-research/afa-augment
  - label: ImageNet models
    url: https://zenodo.org/records/13755777
  - label: CIFAR-10 models
    url: https://zenodo.org/records/11059640
  - label: Paper
    url: https://arxiv.org/abs/2403.01944
---

## Overview

Standard image augmentations such as crops, flips and colour jitter expose a model to a range of visual changes. We investigated which changes these augmentations miss.

## Method

**Auxiliary Fourier-basis Augmentation (AFA)** adds noise constructed from Fourier basis functions. An auxiliary training objective encourages the model to classify these perturbed images correctly alongside the usual training examples.

## Results

Across classification benchmarks, AFA improved robustness to common corruptions and reduced performance changes as perturbations grew stronger. Accuracy on clean images changed little. We released trained models for ImageNet and CIFAR-10.
