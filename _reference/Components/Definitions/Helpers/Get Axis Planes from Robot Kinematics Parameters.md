---
layout: post
title: Get Axis Planes from Robot Kinematics Parameters
nav_order: 1004004001
parent: Helpers
grand_parent: Definition Components
has_toc: false
---


## **Description**

[**Definition**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** Gets the robot axis planes from the given robot kinematics parameters.

## **Usage**

[**Definitions**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** This helper component computes the six robot axis planes and the tool mounting frame from a given set of kinematic parameters placed on a position plane. Plug the Kinematic Parameters output of the [Robot Kinematic Parameters]({{ '/reference/Components/Definitions/Robots/Robot Kinematic Parameters/' | relative_url }}) component (or the Kinematic Parameters output of the [Deconstruct Robot]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot/' | relative_url }}) component) into the Kinematic Parameters input, and plug the Position Plane output of a [Robot]({{ '/reference/Components/Definitions/Robots/Robot/' | relative_url }}) component into the Position Plane input. The Axis Planes and Mounting Frame outputs can be used to inspect or visualize the resulting robot kinematics, for example to check the axis planes before wiring them into simulation or code generation.

## **Input Parameters**

**Position Plane (PP):** Position Plane of the Robot as Plane

[**Kinematic Parameters**]({{ '/reference/Parameters/Definitions/Robot Kinematic Parameters/' | relative_url }}) **(KP):** Robot Kinematic Parameters

## **Output Parameters**

**Axis Planes (AP):** The Axis Planes as a list with Planes.

**Mounting Frame (MF):** The tool mounting frame as a Plane.
