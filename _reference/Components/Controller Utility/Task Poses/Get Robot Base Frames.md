---
layout: post
title: Get Robot Base Frames
nav_order: 1002004003
parent: Task Poses
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Task Poses**]({{ '/reference/Components/Controller Utility/Task Poses/index/' | relative_url }})**:** Gets the robot base frame from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input to get the base frames of all robots defined in the connected ABB controller. The Name (N) output lists the robot names and the Plane (P) output the base frame of each robot as a plane, which can be used as a reference plane, for example to define work objects or as Reference Plane input of the [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) component.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

## **Output Parameters**

**Name (N):** Name of the robot as text

**Plane (P):** Base frame of the robot as a plane
