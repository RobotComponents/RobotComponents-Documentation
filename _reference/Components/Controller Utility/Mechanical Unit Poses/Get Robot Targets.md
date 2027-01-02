---
layout: post
title: Get Robot Targets
nav_order: 1002003002
parent: Mechanical Unit Poses
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Mechanical Unit Poses**]({{ '/reference/Components/Controller Utility/Mechanical Unit Poses/index/' | relative_url }})**:** Gets the current robot targets from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input to read the current robot targets of all tasks of the connected ABB controller. The Name (N) output lists the task names and the Robot Target (RT) output the extracted robot targets as a list. Plug the RT output into the Target input of the [Move]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }}) component to set the target of a robot movement instruction, or into the [Deconstruct Robot Target]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Robot Target/' | relative_url }}) component to inspect the plane and external axis values of a target.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

## **Output Parameters**

**Name (N):** Name of the task

[**Robot Target**]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) **(RT):** Extracted Robot Target
