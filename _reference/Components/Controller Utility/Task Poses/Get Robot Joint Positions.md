---
layout: post
title: Get Robot Joint Positions
nav_order: 1002004004
parent: Task Poses
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Task Poses**]({{ '/reference/Components/Controller Utility/Task Poses/index/' | relative_url }})**:** Gets the current robot joint position from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input to get the current robot joint positions (axis values) of all robots of the connected ABB controller. The Name (N) output lists the robot names and the Robot Joint Position (RJ) output the extracted positions as a list. Plug the RJ output into the Robot Joint Position (RJ) input of the [Forward Kinematics]({{ '/reference/Components/Simulation/Forward Kinematics/' | relative_url }}) component to compute the current pose of a robot, or into other components that accept a Robot Joint Position.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

## **Output Parameters**

**Name (N):** Name of the robot as text

[**Robot Joint Position**]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) **(RJ):** Extracted Robot Joint Positions
