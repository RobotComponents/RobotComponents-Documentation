---
layout: post
title: Acceleration Set
nav_order: 1001002001
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** Defines an instruction to override the acceleration and decceleration values.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component defines an instruction that overrides the acceleration and deceleration values (as a percentage of the normal values) and the ramp (the rate at which acceleration increases) for all following movements. Plug the Acceleration Set (AS) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add this instruction to the RAPID program module.

## **Input Parameters**

**Acceleration (A):** Defines the acceleration and deceleration as a percentage (20-100) of the normal values as a Number.

**Ramp (R):** Defines the rate at which acceleration and deceleration increases as a percentage (10-100) of the normal values as a Number.

## **Output Parameters**

[**Acceleration Set**]({{ '/reference/Parameters/Actions/Instructions/Acceleration Set/' | relative_url }}) **(AS):** Resulting Acceleration Set instruction
