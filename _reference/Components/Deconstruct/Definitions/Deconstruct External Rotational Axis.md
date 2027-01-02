---
layout: post
title: Deconstruct Rotational Axis
nav_order: 1003002002
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [External Rotational Axis]({{ '/reference/Parameters/Definitions/External Rotational Axis/' | relative_url }}) into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs an External Rotational Axis into its parameters: plug the External Rotational Axis output of an [External Rotational Axis]({{ '/reference/Components/Definitions/External Axes/External Rotational Axis/' | relative_url }}) component (or an External Axes output of a [Deconstruct Robot]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot/' | relative_url }}) component) into the External Rotational Axis input. It outputs the axis name, axis plane, axis limits, base mesh, link mesh, axis logic number and the Moves Robot flag, which can be plugged back into the corresponding inputs of an [External Rotational Axis]({{ '/reference/Components/Definitions/External Axes/External Rotational Axis/' | relative_url }}) component to rebuild the axis or used to inspect it.

## **Input Parameters**

[**External Rotational Axis**]({{ '/reference/Parameters/Definitions/External Rotational Axis/' | relative_url }}) **(ERA):** Defines the [External Rotational Axis]({{ '/reference/Parameters/Definitions/External Rotational Axis/' | relative_url }}) to deconstruct.

## **Output Parameters**

**Name (N):** Contains the name of the External Rotational Axis as string.

**Axis Plane (AP):** Contains the axis plane as plane.

**Axis Limits (AL):** Contains the axis limits as list of domains.

**Base Mesh (BM):** Contains the mesh of the External Rotational Axis base.

**Link Mesh (LM):** Contains the mesh of the External Rotational Axis link.

**Axis Logic Number (AL):** Contains the axis logic number. 

**Moves Robot (MR):** Specifies whether or not the External Rotational Axis moves the Robot.
