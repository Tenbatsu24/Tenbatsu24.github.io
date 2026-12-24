---
title: LiteSSL
date: 2026-06-16
categories:
  - project
thumbnail: lite-ssl.png
alt: LiteSSL compares the features extracted from one photograph by DINO, iBOT and LeJEPA.
description: A controlled comparison of DINO, iBOT and LeJEPA with shared architectures, datasets and
  training budgets.

links:
  - label: Code
    url: https://github.com/Open-Knowledge-AI/lite_ssl
  - label: Checkpoints
    url: https://huggingface.co/collections/OK-AI/imagenet-1k-self-supervised-vit-baselines
  - label: Feature viewer
    url: https://huggingface.co/spaces/OK-AI/ViT-Patch-PCA-Visualisation

software: 3
software_title: LiteSSL
software_summary: We trained DINO, iBOT and LeJEPA with the same architectures, data and hardware. The
  viewer shows how the choice of training objective changes what each model sees.
---

## Overview

A difference in performance between two self-supervised learning methods can reflect changes in the architecture, data or training budget. **LiteSSL** compares DINO, iBOT and LeJEPA under matched conditions.

We trained ViT-S/16 and ViT-B/16 models on ImageNet-1K for 100 and 300 epochs per method. The repository provides training configurations, and the checkpoints are available on Hugging Face.

The interactive viewer uses principal component analysis to show how the features learned by each model vary across the same image.
