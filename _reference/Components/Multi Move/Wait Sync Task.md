---
layout: post
title: Wait Sync Task
nav_order: 1005900004
parent: Multi Move Components
grand_parent: Robot Components Categories
---


## **Description**

[**Multi Move Action**]({{ '/reference/Components/Multi Move/index/' | relative_url }})**:** 
Defines an instruction to synchronize several program tasks at a special point in each program.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the [Wait Sync Task]({{ '/reference/Parameters/Actions/Instructions/Wait Sync Task/' | relative_url }}) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to define a Wait Sync Task instruction in the RAPID program module.


## **Input Parameters**

**Sync ID (ID):** Defines the variable name of the synchronization point (syncident) based on a text value. Each name needs to be unique. The first letter should not be a number. Do not use special characters.

[**Task List**]({{ '/reference/Parameters/Actions/Declarations/Task List/' | relative_url }}) **(TL):** Defines the program tasks that should meet in the synchronization point.

**In Position (IP):** Defines whether or not the robot and external axes must have come to a standstill in its synchronization point.

## **Output Parameters**

[**Wait Sync Task**]({{ '/reference/Parameters/Actions/Instructions/Wait Sync Task/' | relative_url }}) **(WST):** Contains the data of a Wait Sync Task instruction.
