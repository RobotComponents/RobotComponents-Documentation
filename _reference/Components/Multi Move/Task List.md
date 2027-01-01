---
layout: post
title: Task List
nav_order: 1005900003
parent: Multi Move Components
grand_parent: Robot Components Categories
---


## **Description**

[**Multi Move Action**]({{ '/reference/Components/Multi Move/index/' | relative_url }})**:** 
Defines a collection that specifies several RAPID program tasks.

## **Input Parameters**

**Name (N):** Defines the variable name of the collection with tasks based on a text value. Each name needs to be unique. The first letter should not be a number. Do not use special characters.

**Task Names (T):** Defines the names of the RAPID program tasks as a list with strings based on text values.

## **Output Parameters**

[**Task List**]({{ '/reference/Parameters/Actions/Declarations/Task List/' | relative_url }}) **(TL):** Contains the data of a Task List declaration. 

## **Usage**

[**Multi Move**]({{ '/reference/Components/Multi Move/index/' | relative_url }})**:** Plug the [Task List]({{ '/reference/Parameters/Actions/Declarations/Task List/' | relative_url }}) output parameter of this component into the Task List input parameter of the [Wait Sync Task]({{ '/reference/Components/Multi Move/Wait Sync Task/' | relative_url }}) and/or [Sync Move On]({{ '/reference/Components/Multi Move/Sync Move On/' | relative_url }}) component to set the RAPID program tasks for these Multi Move synchronization points. This will also add the Task List declaration to the RAPID Program module.

