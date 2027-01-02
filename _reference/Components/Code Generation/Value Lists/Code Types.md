---
layout: post
title: Code Types
nav_order: 1001004002
parent: Value Lists
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Value List**]({{ '/reference/Components/Code Generation/Value Lists/index/' | relative_url }})**:** Defines a value list with code types. The component inserts a value list with the predefined values on the Grasshopper canvas.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component inserts a value list with the predefined code types (Instruction = 0 and Declaration = 1) on the Grasshopper canvas and then removes itself. Plug the inserted value list into the Type input of the Code or [Comment]({{ '/reference/Components/Code Generation/Dynamic Actions/Comment/' | relative_url }}) component to define whether the custom code line or comment is added as an instruction or as a declaration in the RAPID program module.

## **Input Parameters**

This component has no input parameters.

## **Output Parameters**

This component has no output parameters. The predefined values are set in the inserted value list.
