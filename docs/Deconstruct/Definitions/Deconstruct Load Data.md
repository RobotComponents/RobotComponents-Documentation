---
layout: default
title: Deconstruct Load Data
nav_order: 4
parent: Definition Deconstructors
grand_parent: Deconstruct Components
has_toc: false
---

# **{{page.title}}**

## **Description**

[**Deconstruct**]({{ site.baseurl }}{% link docs/Deconstruct/index.md %})**:** Deconstructs a Load Data component into its parameters.

## **Input Parameters**

[**Load Data**]({{ site.baseurl }}{% link docs/Parameters/Definitions/Load Data.md %}) **(LD):** Load Data as Load Data

## **Output Parameters**

**Name (N):** Load Data Name as Text

**Mass (M):** The weight of the load in kg as a Number.

**Center of Gravity (CG):** The center of gravity of the load as a Point.

**Axes of Moment (AM):** The orientation of the load coordinate system defined by the principal inertial axes of the tool as a Plane.

**Inertial Moments (IM):** the moment of inertia of the load in kgm2 as a Vector.
