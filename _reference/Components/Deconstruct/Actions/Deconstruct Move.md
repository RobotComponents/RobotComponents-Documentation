---
layout: post
title: Deconstruct Move
nav_order: 1003001004
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) into its parameters.

## **Input Parameters**

[**Move**]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) **(M):** Defines the [Move]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Type (TY):** Contains the type of the deconstructed move component as an integer value. `0` for `MoveAbsJ`, `1` for `MoveL` and `2` for `MoveJ`.

[**Circular Point**]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) **(CP):** Contains the circular point of the deconstructed move component for `MoveC` instructions as a Robot Target.

[**Target**]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) **(TA):** Contains the target of the deconstructed move component.

[**Speed Data**]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) **(SD):** Contains the [Speed Data]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) of the deconstructed move component.

**Time (TI):** Contains information on the movement time of the deconstructed move component in seconds. If the value is positive, this overwrites the defined speeddata value to obtain the desired movement time.

[**Zone Data**]({{ '/reference/Parameters/Actions/Declarations/Zone Data/' | relative_url }}) **(ZD):** Contains the [Zone Data]({{ '/reference/Parameters/Actions/Declarations/Zone Data/' | relative_url }}) of the deconstructed move component.

[**Robot Tool**]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) **(RT):** Contains the [Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) of the deconstructed move component.

[**Work Object**]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) **(WO):** Contains the [Work Object]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) of the deconstructed move component.
 
[**Set Digital Output**]({{ '/reference/Parameters/Actions/Instructions/Set Digital Output/' | relative_url }}) **(DO):** Contains the [Digital Output]({{ '/reference/Parameters/Actions/Instructions/Set Digital Output/' | relative_url }}) of the deconstructed move component.
