---
layout: post
title: Set Digital Output
nav_order: 1001002008
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** 
Defines an instruction to change the state of a digital output of the robot controller.

## **Input Parameters**

**Name (N):** Defines the name of the digital output based on a text value. This name should match with the name of the digital signal as it defined in the robot controller. 

**State (S):** Defines the state of the digital output that should be set based on a boolean value.

## **Output Parameters**

[**Set Digital Output**]({{ '/reference/Parameters/Actions/Instructions/Set Digital Output/' | relative_url }}) **(SDO):** Contains the instruction to change the state of a defined digital output.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the output of this component into the actions input of a [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add a single instruction to the RAPID program module that sets the state of a defined digital output in the robot controller.
