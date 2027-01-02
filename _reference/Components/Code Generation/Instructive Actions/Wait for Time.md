---
layout: post
title: Wait for Time
nav_order: 1001002014
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** 
Defines an instruction to wait a given amount of time between two other RAPID instructions.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** The Timer output of this component can be plugged into the actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add a wait instruction to the RAPID program module.

## **Input Parameters**

**In Position (P):** Specifies whether or not the mechanical units must have come to a standstill before the wait time starts based on a boolean value.

**Duration (D):** Defines the duration in seconds based on a number value.

## **Output Parameters**

[**Wait for Time**]({{ '/reference/Parameters/Actions/Instructions/Wait for Time/' | relative_url }}) **(WT):** Contains the wait instruction.
