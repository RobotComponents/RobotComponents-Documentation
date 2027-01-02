---
layout: post
title: Quaternion to Plane
nav_order: 1007002002
parent: Calibration
grand_parent: Utility Components
---


## **Description**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** 
Converts quaternion values to a plane.

## **Usage**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** Plug the x-, y- and z-coordinates of the plane origin and the quaternion values (A real part, B/C/D imaginary coefficients - for example taken from the [Plane to Quaternion]({{ '/reference/Components/Utility/Calibration/Plane to Quaternion/' | relative_url }}) component or from the Base Frame data defined in the controller configuration) into the X, Y, Z, A, B, C, D inputs. The Plane output contains the resulting plane, which can be plugged into the Plane input of the [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) component, for example to define the position plane from Base Frame data of the virtual or physical controller.

## **Input Parameters**

**Coord X (X):** Defines the x-coordinate of the plane origin as number.

**Coord Y (Y):** Defines the y-coordinate of the plane origin as number.

**Coord Z (Z):** Defines the z-coordinate of the plane origin as number.

**Quaternion A (A):** Defines the real part of the quaternion as number.

**Quaternion B (B):** Defines the first imaginary coefficient of the quaternion as number.

**Quaternion C (C):** Defines the second imaginary coefficient of the quaternion as number.

**Quaternion D (D):** Defines the third imaginary coefficient of the quaternion as number.

## **Output Parameters**

**Plane (P):** Contains the plane.
