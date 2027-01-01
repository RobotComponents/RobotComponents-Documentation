---
layout: default
title: Get Robot Tool Planes
nav_order: 4
parent: Task Poses
grand_parent: Controller Utility Components
has_toc: false
---

# **{{page.title}}**

## **Description**

[**Task Poses**]({{ site.baseurl }}{% link docs/Controller Utility/Task Poses/index.md %})**:** Gets the current robot tool planes from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Input Parameters**

[**Controller**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Controller.md %}) **(C):** Controller as Controller

**Coordinate System (CS):** The coordinate system type

## **Output Parameters**

**Name (N):** Name of the robot as text

**Plane (P):** Current tool plane of the robot as a plane
