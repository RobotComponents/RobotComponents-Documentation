---
layout: post
title: Movement Types
nav_order: 1001004004
parent: Value Lists
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Value List**]({{ '/reference/Components/Code Generation/Value Lists/index/' | relative_url }})**:** Defines a value list with movement types. The component inserts a value list with the predefined values on the Grasshopper canvas.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component inserts a value list with the predefined movement types (`MoveAbsJ` = 0, `MoveL` = 1, `MoveJ` = 2 and `MoveC` = 3) on the Grasshopper canvas and then removes itself. Plug the inserted value list into the Type input of the [Move]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }}) component to select the movement instruction type.

## **Input Parameters**

This component has no input parameters.

## **Output Parameters**

This component has no output parameters. The predefined values are set in the inserted value list.
