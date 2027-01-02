---
layout: post
title: Plane to Quaternion
nav_order: 1007002001
parent: Calibration
grand_parent: Utility Components
---


## **Description**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** 
Converts a plane to quaternion values.

## **Usage**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** Plug the plane whose orientation you want to convert (for example the End Plane output of the [Forward Kinematics]({{ '/reference/Components/Simulation/Forward Kinematics/' | relative_url }}) component or a plane defining a tool orientation) into the Plane input; the Reference Plane input defines the reference for the conversion and defaults to the world XY-plane. The component outputs the plane origin as Coord X/Y/Z numbers and its orientation as quaternion values (Quaternion A is the real part, B/C/D the imaginary coefficients), which can be plugged into the Coord X/Y/Z and Quaternion A/B/C/D inputs of the [Quaternion to Plane]({{ '/reference/Components/Utility/Calibration/Quaternion to Plane/' | relative_url }}) component to reconstruct the plane.

## **Input Parameters**

**Plane (P):** Defines the plane to be converted.

**Reference Plane (RP):** Defines the reference plane for the conversion. By default this is the world XY-plane.

## **Output Parameters**

**Coord X (X):** Contains the x-coordinate of the plane origin as number.

**Coord Y (Y):** Contains the y-coordinate of the plane origin as number.

**Coord Z (Z):** Contains the z-coordinate of the plane origin as number.

**Quaternion A (A):** Contains the real part of the quaternion as number.

**Quaternion B (B):** Contains the first imaginary coefficient of the quaternion as number.

**Quaternion C (C):** Contains the second imaginary coefficient of the quaternion as number.

**Quaternion D (D):** Contains the third imaginary coefficient of the quaternion as number.
