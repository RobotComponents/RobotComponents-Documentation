---
layout: post
title: Deconstruct Robot Tool
nav_order: 1003002005
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({% link _reference/Components/Deconstruct/index.md %})**:** 
Deconstructs a [Robot Tool]({% link _reference/Parameters/Definitions/Robot Tool.md %}) into its parameters.

## **Input Parameters**

[**Robot Tool**]({% link _reference/Parameters/Definitions/Robot Tool.md %}) **(RT):** Defines the [Robot Tool]({% link _reference/Parameters/Definitions/Robot Tool.md %}) to deconstruct.

## **Output Parameters**

**Name (N):** Contains the robot tool name as a string value.

**Mesh (M):** Contains the robot tool mesh as a mesh.

**Attachment Plane (AP):** Contains the attachment plane of the robot tool as a plane.

**Tool Plane (TP):** Contains the effector plane of the robot tool as a plane.

[**Load Data**]({% link _reference/Parameters/Definitions/Load Data.md %}) **(LD):** Contains the load data of the deconstructed robot tool. The load data contains the mass, center of gravity and moment of inertia of the tool load.