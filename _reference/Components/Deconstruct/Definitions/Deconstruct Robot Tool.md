---
layout: post
title: Deconstruct Robot Tool
nav_order: 1003002005
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Robot Tool into its parameters: plug the Robot Tool output of a [Robot Tool]({{ '/reference/Components/Definitions/Tool and Work Object/Robot Tool/' | relative_url }}) component or of a [Deconstruct Robot]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot/' | relative_url }}) component into the Robot Tool input. It outputs the tool name, mesh, attachment plane, tool (effector) plane and load data, which can be plugged back into the corresponding inputs of a [Robot Tool]({{ '/reference/Components/Definitions/Tool and Work Object/Robot Tool/' | relative_url }}) component to rebuild the tool or used to inspect it.

## **Input Parameters**

[**Robot Tool**]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) **(RT):** Defines the [Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) to deconstruct.

## **Output Parameters**

**Name (N):** Contains the robot tool name as a string value.

**Mesh (M):** Contains the robot tool mesh as a mesh.

**Attachment Plane (AP):** Contains the attachment plane of the robot tool as a plane.

**Tool Plane (TP):** Contains the effector plane of the robot tool as a plane.

[**Load Data**]({{ '/reference/Parameters/Definitions/Load Data/' | relative_url }}) **(LD):** Contains the load data of the deconstructed robot tool. The load data contains the mass, center of gravity and moment of inertia of the tool load.
