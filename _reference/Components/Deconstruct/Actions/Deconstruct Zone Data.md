---
layout: post
title: Deconstruct Zone Data
nav_order: 1003001009
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Zone Data]({{ '/reference/Parameters/Actions/Declarations/Zone Data/' | relative_url }}) into its parameters. 

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Zone Data into its parameters: plug the Zone Data output of a [Zone Data]({{ '/reference/Components/Code Generation/Declarative Actions/Zone Data/' | relative_url }}) component or a Predefined Zone Data value list into the Zone Data input. It outputs the variable name, whether the movement terminates as a `fine` point or fly-by point, and the path zone sizes for TCP, tool reorientation and external axes, which can be plugged back into the corresponding inputs of a [Zone Data]({{ '/reference/Components/Code Generation/Declarative Actions/Zone Data/' | relative_url }}) component or used to inspect the zone settings of a movement.

## **Input Parameters**

[**Zone Data**]({{ '/reference/Parameters/Actions/Declarations/Zone Data/' | relative_url }}) **(ZD):** Defines [Zone Data]({{ '/reference/Parameters/Actions/Declarations/Zone Data/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Name (N):** Contains the zone data variable name. 

**Fine Point (FP):** Contains the boolean that defines whether the movement is to terminate as a stop point (fine point) or as a fly-by point. 

**Path Zone TCP (pzTCP):** Contains the size (the radius) of the TCP zone in mm. 

**Path Zone Orientation (pzORI):** Contains the zone size (the radius) for the tool reorientation. The size is defined as the distance of the TCP from the programmed point in mm.

**Path Zone External Axes (pzEA):** Contains the zone size (the radius) for external axes. The size is defined as the distance of the TCP from the programmed point in mm.

**Zone Orientation (zORI):** Contains the zone size for the tool reorientation in degrees. If the robot is holding the work object, this means an angle of rotation for the work object.

**Zone External Linear Axes (zELA):** Contains the zone size for linear external axes in mm.

**Zone External Rotational Axes (zERA):** Contains the zone size for rotating external axes in degrees.
