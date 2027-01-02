---
layout: post
title: Set Joint Configuration Control
nav_order: 1001002009
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** Defines an instruction to activate or deactivate joint configuration control for all following `MoveJ` move instructions.

## **Input Parameters**

**Is Active (A):** Defines whether the joint configuration control is active based on a boolean value.

## **Output Parameters**

[**Joint Configuration Control**]({{ '/reference/Parameters/Actions/Instructions/Set Joint Configuration Control/' | relative_url }}) **(JCC):** Contains an instruction to activate or deactivate joint configuration control for all following `MoveJ` move instructions.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the output parameter of this component into the Actions input parameter of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add an instruction to the RAPID program module that activates or deactivates joint configuration control.
