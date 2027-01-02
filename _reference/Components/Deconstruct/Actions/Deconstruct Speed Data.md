---
layout: post
title: Deconstruct Speed Data
nav_order: 1003001008
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Speed Data]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Speed Data into its parameters: plug the Speed Data output of a [Speed Data]({{ '/reference/Components/Code Generation/Declarative Actions/Speed Data/' | relative_url }}) component or a Predefined Speed Data value list into the Speed Data input. It outputs the variable name, the TCP velocity in mm/s, the tool reorientation velocity in degrees/s and the linear and rotational external axes velocities (`vLEAX` in mm/s, `vREAX` in degrees/s), which can be plugged back into the corresponding inputs of a [Speed Data]({{ '/reference/Components/Code Generation/Declarative Actions/Speed Data/' | relative_url }}) component or used to inspect the speed settings of a movement.

## **Input Parameters**

[**Speed Data**]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) **(SD):** Defines the [Speed Data]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Name (N):** Contains the variable name of the deconstructed speed data.

**TCP Velocity (vTCP):** Contains the TCP moving velocity of the deconstructed speed data.

**ORI Velocity (vORI):** Contains the reorientation velocity of the robot tool of the deconstructed speed data.

**LEAX Velocity (vLEAX):** Contains the linear external axes moving velocity of the deconstructed speed data.

**REAX Velocity (vREAX):** Contains the external axes reorientation velocity of the deconstructed speed data.
