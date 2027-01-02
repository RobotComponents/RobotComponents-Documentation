---
layout: post
title: Robot Kinematic Parameters
nav_order: 1004001001
parent: Robots
grand_parent: Definition Components
has_toc: false
---


## **Description**

[**Definition**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** Defines the robot kinematic parameters.

## **Usage**

[**Definitions**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** This component defines the robot kinematic parameters (shoulder offset A1, elbow offset A2, wrist offset A3, lateral offset B and link lengths C1 to C4) taken from the robot's technical data sheet, and outputs them as a Kinematic Parameters parameter. Plug the Kinematic Parameters output of this component into the Kinematic Parameters input of a [Robot]({{ '/reference/Components/Definitions/Robots/Robot/' | relative_url }}) component to construct a custom robot. The output can also be plugged into the Kinematic Parameters input of the [Get Axis Planes from Robot Kinematics Parameters]({{ '/reference/Components/Definitions/Helpers/Get Axis Planes from Robot Kinematics Parameters/' | relative_url }}) component to obtain the robot axis planes and mounting frame.

## **Input Parameters**

**A1 (A1):** The shoulder offset as a Number.

**A2 (A2):** The elbow offset as a Number.

**A3 (A3):** The wrist offset as a Number.

**B (B):** The lateral offset as a Number.

**C1 (C1):** The first link length as a Number.

**C2 (C2):** The second link length as a Number.

**C3 (C3):** The third link length as a Number.

**C4 (C4):** The fourth link length as a Number.

## **Output Parameters**

[**Kinematic Parameters**]({{ '/reference/Parameters/Definitions/Robot Kinematic Parameters/' | relative_url }}) **(KP):** Robot Kinematic Parameter
