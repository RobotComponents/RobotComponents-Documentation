---
layout: post
title: Robot Tool Calibration
nav_order: 1007002003
parent: Calibration
grand_parent: Utility Components
---


## **Description**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** EXPERIMENTAL! Calculates the robot tool center point (TCP) from given joint positions. At least four different joint positions need to be declared.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Jog the robot to at least four different positions with the tool tip located at the same location. Feed these joint positions to this component and it will result the calibrated tool center point. The [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component and [Get Robot Joint Positions]({{ '/reference/Components/Controller Utility/Task Poses/Get Robot Joint Positions/' | relative_url }}) component can be used to obtain these joint positions inside Grasshopper.

## **Input Parameters**

[**Robot**]({{ '/reference/Parameters/Definitions/Robot/' | relative_url }}) **(R):** Defines the robot based on a robot parameter. Provide the robot that you use for your tool calibration. 

**[Robot Joint Positions]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) (RJ):** Defines the robot joint positions.

**[External Joint Positions]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) (EJ):** Defines the external axis joint positions. By default empty external joint positions will be used with all external joint positions set to `9E9` (undefined / not connected). 

## **Output Parameters**

**TCP (P):** Contains the calibrated tool center point (TCP) as a point.

**Errors (E):** Contains the maximum calibration errors in x-, y- and z-direction as a vector.
