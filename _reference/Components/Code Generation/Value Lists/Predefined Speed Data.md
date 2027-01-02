---
layout: post
title: Predefined Speed Data
nav_order: 1001004005
parent: Value Lists
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Value List**]({{ '/reference/Components/Code Generation/Value Lists/index/' | relative_url }})**:** Defines a value list with predefined speed data. The component inserts a value list with the predefined values on the Grasshopper canvas.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component inserts a value list with the predefined ABB speed data values (`v5` up to `v7000`) on the Grasshopper canvas and then removes itself. Plug the inserted value list into the Speed Data input of the [Move]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }}) component to use a predefined speeddata value as a number (`vTCP`) for the robot movement instruction instead of a custom Speed Data declaration.

## **Input Parameters**

This component has no input parameters.

## **Output Parameters**

This component has no output parameters. The predefined values are set in the inserted value list.
