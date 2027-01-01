---
layout: post
title: Wait for Time
nav_order: 1001002014
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({% link _reference/Components/Code Generation/Instructive Actions/index.md %})**:** 
Defines an instruction to wait a given amount of time between two other RAPID instructions.

## **Input Parameters**

**In Position (P):** Specifies whether or not the mechanical units must have come to a standstill before the wait time starts based on a boolean value.

**Duration (D):** Defines the duration in seconds based on a number value.

## **Output Parameters**

[**Wait for Time**]({% link _reference/Parameters/Actions/Instructions/Wait for Time.md %}) **(WT):** Contains the wait instruction.

## **Usage**

[**Code Generation**]({% link _reference/Components/Code Generation/index.md %})**:** The Timer output of this component can be plugged into the actions input of the [RAPID Generator]({% link _reference/Components/Code Generation/RAPID Generator.md %}) component to add a wait instruction to the RAPID program module.
