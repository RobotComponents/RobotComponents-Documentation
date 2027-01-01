---
layout: post
title: Wait Sync Task
nav_order: 1005900004
parent: Multi Move Components
grand_parent: Robot Components Categories
---


## **Description**

[**Multi Move Action**]({% link _reference/Components/Multi Move/index.md %})**:** 
Defines an instruction to synchronize several program tasks at a special point in each program.

## **Input Parameters**

**Sync ID (ID):** Defines the variable name of the synchronization point (syncident) based on a text value. Each name needs to be unique. The first letter should not be a number. Do not use special characters.

[**Task List**]({% link _reference/Parameters/Actions/Declarations/Task List.md %}) **(TL):** Defines the program tasks that should meet in the synchronization point.

**In Position (IP):** Defines whether or not the robot and external axes must have come to a standstill in its synchronization point.

## **Output Parameters**

[**Wait Sync Task**]({% link _reference/Parameters/Actions/Instructions/Wait Sync Task.md %}) **(WST):** Contains the data of a Wait Sync Task instruction.

## **Usage**

[**Code Generation**]({% link _reference/Components/Code Generation/index.md %})**:** Plug the [Wait Sync Task]({% link _reference/Parameters/Actions/Instructions/Wait Sync Task.md %}) output of this component into the Actions input of the [RAPID Generator]({% link _reference/Components/Code Generation/RAPID Generator.md %}) component to define a Wait Sync Task instruction in the RAPID program module.

