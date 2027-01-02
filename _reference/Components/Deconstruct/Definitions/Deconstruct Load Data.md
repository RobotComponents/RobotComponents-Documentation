---
layout: post
title: Deconstruct Load Data
nav_order: 1003002003
parent: Definition Deconstructors
grand_parent: Deconstruct Components
has_toc: false
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** Deconstructs a Load Data component into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Load Data into its parameters: plug the Load Data output of a [Load Data]({{ '/reference/Components/Definitions/Tool and Work Object/Load Data/' | relative_url }}) component or of a [Deconstruct Robot Tool]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot Tool/' | relative_url }}) component into the Load Data input. It outputs the name, mass in kg, center of gravity, axes of moment (orientation of the load coordinate system as a plane) and inertial moments, which can be plugged back into the corresponding inputs of a [Load Data]({{ '/reference/Components/Definitions/Tool and Work Object/Load Data/' | relative_url }}) component to rebuild the load data or used to inspect it.

## **Input Parameters**

[**Load Data**]({{ '/reference/Parameters/Definitions/Load Data/' | relative_url }}) **(LD):** Load Data as Load Data

## **Output Parameters**

**Name (N):** Load Data Name as Text

**Mass (M):** The weight of the load in kg as a Number.

**Center of Gravity (CG):** The center of gravity of the load as a Point.

**Axes of Moment (AM):** The orientation of the load coordinate system defined by the principal inertial axes of the tool as a Plane.

**Inertial Moments (IM):** the moment of inertia of the load in kgm2 as a Vector.
