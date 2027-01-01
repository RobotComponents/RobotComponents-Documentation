---
layout: default
title: Upload Program
nav_order: 2
parent: Run Programs
grand_parent: Controller Utility Components
has_toc: false
---

# **{{page.title}}**

## **Description**

[**Run Programs**]({{ site.baseurl }}{% link docs/Controller Utility/Run Programs/index.md %})**:** Uploads RAPID modules directly to a real or virtual ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Input Parameters**

[**Controller**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Controller.md %}) **(C):** Controller as Controller

**Upload (U):** Upload as bool

**Module (M):** Module as a list with code lines

## **Output Parameters**

**Status (S):** Controller status
