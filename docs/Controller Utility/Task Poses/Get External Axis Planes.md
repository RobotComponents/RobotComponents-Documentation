---
layout: default
title: Get External Axis Planes
nav_order: 1
parent: Task Poses
grand_parent: Controller Utility Components
has_toc: false
---

# **{{page.title}}**

## **Description**

[**Task Poses**]({{ site.baseurl }}{% link docs/Controller Utility/Task Poses/index.md %})**:** Gets the current external planes from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Input Parameters**

[**Controller**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Controller.md %}) **(C):** Controller as Controller

**Coordinate System (CS):** The coordinate system type

## **Output Parameters**

**Name (N):** Name of the external axis as text

**Plane (P):** Current external axis plane as a plane
