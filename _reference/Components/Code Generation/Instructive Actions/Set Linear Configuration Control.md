---
layout: post
title: Set Linear Configuration Control
nav_order: 1001002010
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** Defines an instruction to activate or deactivate linear configuration control for all following `MoveL` move instructions.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the output parameter of this component into the Actions input parameter of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add an instruction to the RAPID program module that activates or deactivates linear configuration control.

## **Input Parameters**

**Is Active (A):** Defines whether the linear configuration control is active based on a boolean value.

## **Output Parameters**

[**Linear Configuration Control**]({{ '/reference/Parameters/Actions/Instructions/Set Linear Configuration Control/' | relative_url }}) **(LCC):** Contains an instruction to activate or deactivate linear configuration control for all following `MoveL` move instructions.
