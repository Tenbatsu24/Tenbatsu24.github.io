---
title: 'Towards Brain MRI Foundation Models for the Clinic: Findings from the FOMO25 Challenge'
date: 2026-04-13
categories:
  - publication
publication_order: 3
authors: A. Munk, S. Cerri, …, P. Vaish, et al.
venue: Preprint · 2026
thumbnail: fomo60k.png
alt: FOMO25, the first foundation model challenge for brain MRI.
description: A comparison of 19 brain MRI foundation models on clinical classification, segmentation and
  regression tasks.

links:
  - label: Paper
    url: https://arxiv.org/abs/2604.11679
  - label: Our submission
    url: https://github.com/Tenbatsu24/LatentCampus
  - label: Challenge results
    url: https://fomo25.github.io/results
---

## Overview

Clinical brain MRI scans vary in quality, acquisition protocol and patient population. Can a model pretrained on unlabelled scans generalise when only a few labelled examples are available?

## Method

The FOMO25 challenge at MICCAI 2025 evaluated 19 models from 16 teams. The Methods Track used the FOMO60K pretraining dataset, while the Open Track allowed other sources of training data. The clinical tasks covered infarct classification, meningioma segmentation and brain age estimation.

## Results

Self-supervised pretraining improved generalisation to clinical images. The strongest models transferred well enough to outperform supervised baselines trained on data from the target domain. Our team, LatentCampus, won the Open Track.
