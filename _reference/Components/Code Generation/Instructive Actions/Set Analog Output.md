---
layout: post
title: Set Analog Output
nav_order: 1001002007
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** 
Defines an instruction to change the state of an analog output of the robot controller.

## **Input Parameters**

**Name (N):** Defines the name of the analog output based on a text value. This name should match with the name of the analog signal as it defined in the robot controller. 

**Value (V):** Defines the value of the analog output that should be set based on a number value.

## **Output Parameters**

[**Set Analog Output**]({{ '/reference/Parameters/Actions/Instructions/Set Analog Output/' | relative_url }}) **(SAO):** Contains the instruction to change the state of a defined analog output.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the output of this component into the actions input of a [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add a single instruction to the RAPID program module that sets the state of a defined analog input in the robot controller.
