---
layout: post
title: Get External Joint Positions
nav_order: 1002004002
parent: Task Poses
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Task Poses**]({{ '/reference/Components/Controller Utility/Task Poses/index/' | relative_url }})**:** Gets the current external joint position from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input to get the current external joint positions (axis values) of all external axes of the connected ABB controller. The Name (N) output lists the external axis names and the External Joint Position (EJ) output the extracted positions as a data tree. Plug the EJ output into the External Joint Position (EJ) input of the Joint Target, Robot Target or [Forward Kinematics]({{ '/reference/Components/Simulation/Forward Kinematics/' | relative_url }}) components to use the current external axis values.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

## **Output Parameters**

**Name (N):** Name of the external axis as text

**External Joint Position (EJ):** Extracted External Joint Positions
