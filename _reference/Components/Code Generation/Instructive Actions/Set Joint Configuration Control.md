---
layout: post
title: Set Joint Configuration Control
nav_order: 1001002009
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({% link _reference/Components/Code Generation/Instructive Actions/index.md %})**:** Defines an instruction to activate or deactivate joint configuration control for all following `MoveJ` move instructions.

## **Input Parameters**

**Is Active (A):** Defines if the joint configuration control is active based on a boolean value.

## **Output Parameters**

[**Joint Configuration Control**]({% link _reference/Parameters/Actions/Instructions/Set Joint Configuration Control.md %}) **(JCC):** Contains an instruction to activate or deactivate joint configuration control for all following `MoveJ` move instructions.

## **Usage**

[**Code Generation**]({% link _reference/Components/Code Generation/index.md %})**:** Plug the output parameter of this component into the Actions input parameter of the [RAPID Generator]({% link _reference/Components/Code Generation/RAPID Generator.md %}) component to add an instruction to the RAPID program module that activates or deactivates joint configuration control.
