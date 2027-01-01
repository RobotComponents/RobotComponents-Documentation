---
layout: post
title: Deconstruct Move
nav_order: 1003001004
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({% link _reference/Components/Deconstruct/index.md %})**:** 
Deconstructs a [Move]({% link _reference/Parameters/Actions/Instructions/Move.md %}) into its parameters.

## **Input Parameters**

[**Move**]({% link _reference/Parameters/Actions/Instructions/Move.md %}) **(M):** Defines the [Move]({% link _reference/Components/Code Generation/Instructive Actions/Move.md %}) to be deconstructed.

## **Output Parameters**

**Type (TY):** Contains the type of the deconstructed move component as an integer value. `0` for `MoveAbsJ`, `1` for `MoveL` and `2` for `MoveJ`.

[**Circular Point**]({% link _reference/Parameters/Actions/Declarations/Robot Target.md %}) **(CP):** Contains the circular point of the deconstructed move component for `MoveC` instructions as a Robot Target.

[**Target**]({% link _reference/Parameters/Actions/Declarations/Target.md %}) **(TA):** Contains the target of the deconstructed move component.

[**Speed Data**]({% link _reference/Parameters/Actions/Declarations/Speed Data.md %}) **(SD):** Contains the [Speed Data]({% link _reference/Parameters/Actions/Declarations/Speed Data.md %}) of the deconstructed move component.

**Time (TI):** Contains information on the movement time of the deconstructed move component in seconds. If the value is positive, this overwrites the defined speeddata value to obtain the desired movement time.

[**Zone Data**]({% link _reference/Parameters/Actions/Declarations/Zone Data.md %}) **(ZD):** Contains the [Zone Data]({% link _reference/Parameters/Actions/Declarations/Zone Data.md %}) of the deconstructed move component.

[**Robot Tool**]({% link _reference/Parameters/Definitions/Robot Tool.md %}) **(RT):** Contains the [Robot Tool]({% link _reference/Parameters/Definitions/Robot Tool.md %}) of the deconstructed move component.

[**Work Object**]({% link _reference/Parameters/Definitions/Work Object.md %}) **(WO):** Contains the [Work Object]({% link _reference/Parameters/Definitions/Work Object.md %}) of the deconstructed move component.
 
[**Set Digital Output**]({% link _reference/Parameters/Actions/Instructions/Set Digital Output.md %}) **(DO):** Contains the [Digital Output]({% link _reference/Parameters/Actions/Instructions/Set Digital Output.md %}) of the deconstructed move component.
