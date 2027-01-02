---
layout: post
title: Velocity Set
nav_order: 1001002011
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** Defines an instruction to override and limit the TCP speed.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component defines an instruction that overrides the programmed velocity as a percentage and limits the maximum TCP velocity in mm/s for all following movements. Plug the Velocity Set (VS) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add this instruction to the RAPID program module.

## **Input Parameters**

**Override (O):** Defines the desired velocity as a percentage (0-100) of the programmed velocity as a Number

**Max (M):** Defines the maximum TCP velocity in mm/s as a Number.

## **Output Parameters**

[**Velocity Set**]({{ '/reference/Parameters/Actions/Instructions/Velocity Set/' | relative_url }}) **(VS):** Resulting Velocity Set instruction
