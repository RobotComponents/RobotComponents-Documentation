---
layout: post
title: Speed Data
nav_order: 1001001006
parent: Declarative Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Declarative Action**]({{ '/reference/Components/Code Generation/Declarative Actions/index/' | relative_url }})**:** Defines the speed data for a [Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) component. The speed data is used to specify the velocity at which both the robot and the external axes move. 

## **Input Parameters**

**Name (N):** Defines the name of the speed data based on a text value. Each speed data name needs to be unique or empty. The first letter shouldn’t be a number. Don’t use special characters. The variables names will be updated based on the list or datatree structure this component generates.

**TCP Velocity (vTCP):** Defines the velocity of the tool center point (TCP) in mm/s as a number value.

**ORI Velocity (vORI):** Defines the reorientation velocity of the robot tool in degrees/s as a number value.

**LEAX Velocity (vLEAX):** Defines the external linear axes velocity in mm/s as a number value.

**REAX Velocity (vREAX):** Defines the external axes reorientation velocity in degrees/s as a number value.

## **Output Parameters**

**[Speed Data]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) (SD):** Contains the speed data as action for a robot movement instruction.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the [Speed Data]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) output parameter of this component into the Speed Data input parameter of the [Move]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }}) component to set the speed behavior of the robot movement. This will also add a speeddata declaration to the RAPID program module.
