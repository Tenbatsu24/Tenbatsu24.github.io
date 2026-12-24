---
title: Joint Manifold Learning and Optimal Transport for Dynamic Imaging
date: 2025-05-17
categories:
  - publication
publication_order: 7
authors: S. Dummer, P. Vaish, C. Brune
venue: SSVM 2025
thumbnail: joint-ot.jpg
alt: A sequence of images is encoded as a trajectory on a manifold, then decoded.
description: Combining low-dimensional image manifold models with optimal transport priors to better reconstruct
  time-evolving images from scarce data.

links:
  - label: Paper
    url: https://doi.org/10.1007/978-3-031-92366-1_31
  - label: arXiv
    url: https://arxiv.org/abs/2505.11913
  - label: Code
    url: https://github.com/SCdummer/joint-manifold-learning-and-ot
---

## Overview

In dynamic imaging, researchers may have access to only a few image sequences, each with a small number of observations. This makes it difficult to reconstruct how biological structures change between observations.

## Method

We combined a low-dimensional model of the image manifold with an optimal transport prior. The manifold model learns structure shared across image sequences, while optimal transport describes how a particular sequence evolves.

## Results

The shared image structure guides interpolation between observations. In turn, the optimal transport prior constrains how the latent representation evolves over time.
