---
layout: post
title: Task List
nav_order: 1005900003
parent: Multi Move Components
grand_parent: Robot Components Categories
---


## **Description**

[**Multi Move Action**]({% link _reference/Components/Multi Move/index.md %})**:** 
Defines a collection that specifies several RAPID program tasks.

## **Input Parameters**

**Name (N):** Defines the variable name of the collection with tasks based on a text value. Each name needs to be unique. The first letter should not be a number. Do not use special characters.

**Task Names (T):** Defines the names of the RAPID program tasks as a list with strings based on text values.

## **Output Parameters**

[**Task List**]({% link _reference/Parameters/Actions/Declarations/Task List.md %}) **(TL):** Contains the data of a Task List declaration. 

## **Usage**

[**Multi Move**]({% link _reference/Components/Multi Move/index.md %})**:** Plug the [Task List]({% link _reference/Parameters/Actions/Declarations/Task List.md %}) output parameter of this component into the Task List input parameter of the [Wait Sync Task]({% link _reference/Components/Multi Move/Wait Sync Task.md %}) and/or [Sync Move On]({% link _reference/Components/Multi Move/Sync Move On.md %}) component to set the RAPID program tasks for these Multi Move synchronization points. This will also add the Task List declaration to the RAPID Program module.

