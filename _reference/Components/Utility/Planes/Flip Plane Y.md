---
layout: post
title: Flip Plane Y
nav_order: 1007001002
parent: Planes
grand_parent: Utility Components
---


## **Description**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** 
Flips the plane to the opposite direction by setting its y-Axis negative.

## **Input Parameters**

**Plane (P):** Defines the plane or a list of planes to flip.

## **Output Parameters**

**Plane (P):** Outputs all input planes flipped.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** 
Plug the Plane output of this component into the Plane input of the [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) component. 
Since be default grasshopper planes are facing the wrong direction when working with robot components, this component makes life easier.
