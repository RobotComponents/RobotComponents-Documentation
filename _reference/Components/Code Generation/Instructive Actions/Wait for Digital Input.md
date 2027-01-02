---
layout: post
title: Wait for Digital Input
nav_order: 1001002013
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** 
Defines an instruction to wait for the signal of a Digital Input from the robot controller.

## **Input Parameters**

**Digital Input Name (N):** Defines the name of the digital input based on a text value.

**State (S):** Defines the state of the digital input that should be waited for.

## **Output Parameters**

[**Wait for Digital Input**]({{ '/reference/Parameters/Actions/Instructions/Wait for Digital Input/' | relative_url }}) **(WDI):**  Contains the instruction to wait for the signal of a defined digital input from the robot controller.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the output of this component into the Actions input of a [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add an instruction that waits for the signal of a defined digital input from the robot controller in the RAPID program module.
