---
layout: post
title: Flip Plane X
nav_order: 1007001001
parent: Planes
grand_parent: Utility Components
---


## **Description**

[**Utility**]({% link _reference/Components/Utility/index.md %})**:** 
Flips the plane to the opposite direction by setting its x-Axis negative.

## **Input Parameters**

**Plane (P):** Defines the plane or a list of planes to flip.

## **Output Parameters**

**Plane (P):** Outputs all input planes flipped.

## **Usage**

[**Code Generation**]({% link _reference/Components/Code Generation/index.md %})**:** 
Plug the Plane output of this component into the Plane input of the [Robot Target]({% link _reference/Components/Code Generation/Declarative Actions/Robot Target.md %}) component. 
Since be default grasshopper planes are facing the wrong direction when working with robot components, this component makes life easier.
