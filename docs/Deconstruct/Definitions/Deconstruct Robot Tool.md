---
layout: default
title: Deconstruct Robot Tool
nav_order: 2
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---

# **{{page.title}}**

## **Description**

[**Deconstruct**]({{ site.baseurl }}{% link docs/Deconstruct/index.md %})**:** 
Deconstructs a [Robot Tool]({{ site.baseurl }}{% link docs/Parameters/Definitions/Robot Tool.md %}) into its parameters.

## **Input Parameters**

[**Robot Tool**]({{ site.baseurl }}{% link docs/Parameters/Definitions/Robot Tool.md %}) **(RT):** Defines the [Robot Tool]({{ site.baseurl }}{% link docs/Parameters/Definitions/Robot Tool.md %}) to deconstruct.

## **Output Parameters**

**Name (N):** Contains the robot tool name as a string value.

**Mesh (M):** Contains the robot tool mesh as a mesh.

**Attachment Plane (AP):** Contains the attachment plane of the robot tool as a plane.

**Tool Plane (TP):** Contains the effector plane of the robot tool as a plane.

[**Load Data**]({{ site.baseurl }}{% link docs/Parameters/Definitions/Load Data.md %}) **(LD):** Contains the load data of the deconstructed robot tool. The load data contains the mass, center of gravity and moment of inertia of the tool load.