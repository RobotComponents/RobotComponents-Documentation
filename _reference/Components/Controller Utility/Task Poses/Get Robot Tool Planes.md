---
layout: post
title: Get Robot Tool Planes
nav_order: 1002004005
parent: Task Poses
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Task Poses**]({{ '/reference/Components/Controller Utility/Task Poses/index/' | relative_url }})**:** Gets the current robot tool planes from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input and set the Coordinate System (CS) input to get the current tool planes (TCP positions) of all robots of the connected controller in that coordinate system; if left empty a value list with the coordinate system type (World, Base or Work Object) is created automatically on the input. The Name (N) output lists the robot names and the Plane (P) output the current tool plane of each robot as a plane, which can be plugged into the Plane (P) input of the [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) component or used for visualization.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

**Coordinate System (CS):** The coordinate system type

## **Output Parameters**

**Name (N):** Name of the robot as text

**Plane (P):** Current tool plane of the robot as a plane
