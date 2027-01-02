---
layout: post
title: Get Joint Targets
nav_order: 1002003001
parent: Mechanical Unit Poses
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Mechanical Unit Poses**]({{ '/reference/Components/Controller Utility/Mechanical Unit Poses/index/' | relative_url }})**:** Gets the current joint targets from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input to read the current joint targets of all tasks/mechanical units of the connected ABB controller. The Name (N) output lists the task names and the Joint Target (JT) output the extracted joint targets as a list. Plug the JT output into the Joint Target input of the [Deconstruct Joint Target]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Joint Target/' | relative_url }}) component to split a target into its robot and external axis values, or plug those into the Robot Joint Position (RJ) and External Joint Position (EJ) inputs of the Joint Target or [Forward Kinematics]({{ '/reference/Components/Simulation/Forward Kinematics/' | relative_url }}) components.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

## **Output Parameters**

**Name (N):** Name of the task

[**Joint Target**]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) **(JT):** Extracted Joint Target
