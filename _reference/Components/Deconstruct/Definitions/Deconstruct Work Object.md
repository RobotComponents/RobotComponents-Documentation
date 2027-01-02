---
layout: post
title: Deconstruct Work Object
nav_order: 1003002007
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Work Object]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Work Object into its parameters: plug the Work Object output of a [Work Object]({{ '/reference/Components/Definitions/Tool and Work Object/Work Object/' | relative_url }}) component or of a [Deconstruct Move]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Move/' | relative_url }}) component into the Work Object input. It outputs the work object name, the work object plane and the attached external axis (if any), which can be plugged back into the corresponding inputs of a [Work Object]({{ '/reference/Components/Definitions/Tool and Work Object/Work Object/' | relative_url }}) component to rebuild the work object or used to inspect it.

## **Input Parameters**

[**Work Object**]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) **(WO):** Defines the [Work Object]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) to deconstruct.

## **Output Parameters**

**Name (N):** Contains the work object name as string.

**Plane (WP):** Contains the work object plane.

[**External Axis**]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) **(EA):** Contains the [External Axis]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) of the work object.
