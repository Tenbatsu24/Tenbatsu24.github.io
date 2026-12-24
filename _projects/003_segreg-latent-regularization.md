---
title: 'SegReg: Latent Space Regularization for Improved Medical Image Segmentation'
date: 2026-02-26
categories:
  - publication
publication_order: 4
authors: P. Vaish, A. Ranem, F. Meister, T. Heimann, C. Brune, J. M. Wolterink
venue: Preprint · 2026
thumbnail: segreg.jpg
alt: A constrained latent space limits distribution drift between successive segmentation tasks.
description: A latent-space regularisation framework for U-Net models that improves domain generalisation
  and continual learning in medical segmentation.

links:
  - label: Paper
    url: https://arxiv.org/abs/2602.23509
---

## Overview

Common segmentation losses measure how accurately a model labels individual voxels. They leave the organisation of the model's internal features largely unconstrained.

## Method

**SegReg** regularises the feature maps inside a U-Net while retaining the usual segmentation loss. We evaluated it on prostate, cardiac and hippocampal segmentation.

## Results

SegReg improved generalisation to new domains. When models learned a sequence of tasks, it reduced drift and helped transfer what they had learned to later tasks without extra memory or additional parameters.
