---
layout: post
title: Circle Path Modes
nav_order: 1001004001
parent: Value Lists
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Value List**]({{ '/reference/Components/Code Generation/Value Lists/index/' | relative_url }})**:** Defines a value list with circle path modes. The component inserts a value list with the predefined values on the Grasshopper canvas.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component inserts a value list with the predefined circle path modes (`PathFrame`, `ObjectFrame`, `CirPointOri`, `Wrist45`, `Wrist46` and `Wrist56`) on the Grasshopper canvas and then removes itself. Plug the inserted value list into the Mode input of the [Circle Path Mode]({{ '/reference/Components/Code Generation/Instructive Actions/Circle Path Mode/' | relative_url }}) component to set the circle path mode for the following `MoveC` instructions.

## **Input Parameters**

This component has no input parameters.

## **Output Parameters**

This component has no output parameters. The predefined values are set in the inserted value list.
