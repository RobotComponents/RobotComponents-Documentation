---
layout: post
title: Deconstruct Robot Kinematic Parameters
nav_order: 1003002004
parent: Definition Deconstructors
grand_parent: Deconstruct Components
has_toc: false
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** Deconstructs a Robot Kinematic Parameters component into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs Robot Kinematic Parameters into their individual values: plug the Kinematic Parameters output of a [Robot Kinematic Parameters]({{ '/reference/Components/Definitions/Robots/Robot Kinematic Parameters/' | relative_url }}) component or of a [Deconstruct Robot]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot/' | relative_url }}) component into the Kinematic Parameters input. It outputs the shoulder offset (A1), elbow offset (A2), wrist offset (A3), lateral offset (B) and link lengths (C1 to C4) as numbers, which can be plugged back into the corresponding inputs of a [Robot Kinematic Parameters]({{ '/reference/Components/Definitions/Robots/Robot Kinematic Parameters/' | relative_url }}) component or used to inspect the kinematics of a robot.

## **Input Parameters**

[**Kinematic Parameters**]({{ '/reference/Parameters/Definitions/Robot Kinematic Parameters/' | relative_url }}) **(KP):** Robot Kinematic Parameters

## **Output Parameters**

**A1 (A1):** The shoulder offset.

**A2 (A2):** The elbow offset.

**A3 (A3):** The wrist offset.

**B (B):** The lateral offset.

**C1 (C1):** The first link length.

**C2 (C2):** The second link length.

**C3 (C3):** The third link length.

**C4 (C4):** The fourth link length
