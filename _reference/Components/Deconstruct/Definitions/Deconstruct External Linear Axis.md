---
layout: post
title: Deconstruct External Linear Axis
nav_order: 1003002001
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [External Linear Axis]({{ '/reference/Parameters/Definitions/External Linear Axis/' | relative_url }}) parameter into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs an External Linear Axis into its parameters: plug the External Linear Axis output of an [External Linear Axis]({{ '/reference/Components/Definitions/External Axes/External Linear Axis/' | relative_url }}) component (or an External Axes output of a [Deconstruct Robot]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot/' | relative_url }}) component) into the External Linear Axis input. It outputs the axis name, attachment plane, axis direction, axis limits, base mesh, link mesh, axis logic number and the Moves Robot flag, which can be plugged back into the corresponding inputs of an [External Linear Axis]({{ '/reference/Components/Definitions/External Axes/External Linear Axis/' | relative_url }}) component to rebuild the axis or used to inspect it.

## **Input Parameters**

[**External Linear Axis**]({{ '/reference/Parameters/Definitions/External Linear Axis/' | relative_url }}) **(ELA):**  Defines the [External Linear Axis]({{ '/reference/Parameters/Definitions/External Linear Axis/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Name (N):** Contains the name of the external linear axis as string.

**Attachment Plane (AP):** Contains the attachment plane for the robot. 

**Axis (A):** Contains the Axis as vector.

**Axis Limits (AL):** Contains the Axis Limits as domain.

**Base Mesh (BM):** Contains the Mesh for the External Linear Axis Base.

**Link Mesh (LM):** Contains the Mesh for the External Linear Axis Link.

**Axis Logic Number (AL):** Contains the axis logic number. 

**Moves Robot (MR):** Specifies whether or not the External Linear Axis moves the Robot.
