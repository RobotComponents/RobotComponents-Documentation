---
layout: post
title: Set Linear Configuration Control
nav_order: 1001002010
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({% link _reference/Components/Code Generation/Instructive Actions/index.md %})**:** Defines an instruction to activate or deactivate linear configuration control for all following `MoveL` move instructions.

## **Input Parameters**

**Is Active (A):** Defines if the linear configuration control is active based on a boolean value.

## **Output Parameters**

[**Linear Configuration Control**]({% link _reference/Parameters/Actions/Instructions/Set Linear Configuration Control.md %}) **(LCC):** Contains an instruction to activate or deactivate linear configuration control for all following `MoveL` move instructions.

## **Usage**

[**Code Generation**]({% link _reference/Components/Code Generation/index.md %})**:** Plug the output parameter of this component into the Actions input parameter of the [RAPID Generator]({% link _reference/Components/Code Generation/RAPID Generator.md %}) component to add an instruction to the RAPID program module that activates or deactivates linear configuration control.
