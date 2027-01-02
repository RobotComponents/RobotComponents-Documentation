---
layout: post
title: Load Data
nav_order: 1004003001
parent: Tool and Work Object
grand_parent: Definition Components
has_toc: false
---


## **Description**

[**Definition**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** Defines load data.

## **Usage**

[**Definitions**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** This component defines load data (the mass in kg, center of gravity, orientation of the load coordinate system given as axes of moment, and the inertial moments in kgm2) and outputs it as a Load Data parameter. Plug the Load Data output of this component into the Load Data input of a [Robot Tool]({{ '/reference/Components/Definitions/Tool and Work Object/Robot Tool/' | relative_url }}) component to define the tool load of the robot tool. The outputs of the corresponding [Deconstruct Load Data]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Load Data/' | relative_url }}) component can be plugged back into the inputs of this component to edit an existing load data.

## **Input Parameters**

**Name (N):** Load Data name as Text.

**Mass (M):** The weight of the load in kg as a Number.

**Center of Gravity (CG):** The center of gravity of the load as a Point.

**Axes of Moment (AM):** The orientation of the load coordinate system defined by the principal inertial axes of the tool as a Plane.

**Inertial Moments (IM):** the moment of inertia of the load in kgm2 as a Vector.

## **Output Parameters**

[**Load Data**]({{ '/reference/Parameters/Definitions/Load Data/' | relative_url }}) **(LD):** Resulting Load Data
