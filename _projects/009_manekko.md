---
title: 'Manekko: Training Small but Foundational 3D Medical Models by Mimicking Natural Vision Model Features'
date: 2026-11-27
categories:
  - publication
publication_order: 2
authors: P. Vaish, M. Baumgartner, T. Heimann, J. M. Wolterink, C. Brune
venue: Preprint · 2026
thumbnail: manekko.webp
alt: Manekko combines features from axial, coronal and sagittal slices into one 3D representation.
description: A compact 3D medical image encoder trained to reproduce features from a pretrained 2D vision
  model.

links:
  - label: Paper
    url: https://arxiv.org/abs/2611.37538
  - label: Code
    url: https://github.com/MIAGroupUT/Manekko
  - label: Models
    url: https://huggingface.co/collections/Tenbatsu2424/manekko-3d-volume-features
  - label: Feature viewer
    url: https://huggingface.co/spaces/Tenbatsu2424/Manekko-3D-Patch-PCA

selected: 1
short_title: Manekko
selected_venue: Preprint · 2026
selected_summary: We trained a compact 3D encoder to mimic features from a 2D model trained on photographs.
  Across 15 MRI and CT segmentation datasets, it matched a model with about eight times as many encoder
  parameters.

software: 1
software_title: Manekko
software_summary: Two compact 3D encoders pretrained on brain MRI and multi-anatomy CT. The interactive
  viewer compares the features four encoders extract from the same volume.
software_links:
  - label: Code
    url: https://github.com/MIAGroupUT/Manekko
  - label: MRI weights
    url: https://huggingface.co/Tenbatsu2424/Manekko_OpenMind
  - label: CT weights
    url: https://huggingface.co/Tenbatsu2424/Manekko_PanCancerCT
  - label: Feature viewer
    url: https://huggingface.co/spaces/Tenbatsu2424/Manekko-3D-Patch-PCA
---

## Overview

Can a model trained on photographs help us interpret a 3D scan? We investigated whether features learned from natural images could guide the training of a compact 3D encoder.

## Method

**Manekko** extracts features from axial, coronal and sagittal slices using a frozen 2D vision model. The 3D encoder learns to reproduce the combined patch features and their relationships. We pretrained separate encoders on brain MRI and on CT scans of different anatomical regions.

## Results

Across 15 MRI and CT segmentation datasets, Manekko achieved comparable mean Dice scores to a model with about eight times as many encoder parameters. We evaluated the encoders both frozen and after fine-tuning.
