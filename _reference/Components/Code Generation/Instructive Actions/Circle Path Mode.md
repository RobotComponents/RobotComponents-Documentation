---
layout: post
title: Circle Path Mode
nav_order: 1001002002
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** Defines the Circle Path Mode for all following MoveC instructions.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component defines the circle path mode that is used for all following `MoveC` instructions (0 for Path Frame, 1 for Object Frame, 2 for Circle Point Orientation, 3 for `Wrist45`, 4 for `Wrist46` and 5 for `Wrist56`; a Circle Path Modes value list is created automatically if the Mode input is left empty). Plug the Circle Path Mode (CPM) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add this instruction to the RAPID program module before the `MoveC` movements it should affect.

## **Input Parameters**

**Mode (M):** Type of the Circle Path Mode as integer.

## **Output Parameters**

[**Circle Path Mode**]({{ '/reference/Parameters/Actions/Instructions/Circle Path Mode/' | relative_url }}) **(CPM):** Resulting Circle Path Mode
