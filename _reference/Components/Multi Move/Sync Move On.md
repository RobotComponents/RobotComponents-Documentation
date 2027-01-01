---
layout: post
title: Sync Move On
nav_order: 1005900002
parent: Multi Move Components
grand_parent: Robot Components Categories
---


## **Description**

[**Multi Move Action**]({{ '/reference/Components/Multi Move/index/' | relative_url }})**:** 
Defines an instruction that starts a sequence of synchronized movements.

## **Input Parameters**

**Sync ID (ID):** Defines the variable name of the synchronization point (syncident) based on a text value. Each name needs to be unique. The first letter should not be a number. Do not use special characters.

[**Task List**]({{ '/reference/Parameters/Actions/Declarations/Task List/' | relative_url }}) **(TL):** Defines the program tasks that should meet in the synchronization point.

## **Output Parameters**

[**Sync Move On**]({{ '/reference/Parameters/Actions/Instructions/Sync Move On/' | relative_url }}) **(SMON):** Contains the data of a Sync Move On instruction.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the [Sync Move On]({{ '/reference/Parameters/Actions/Instructions/Sync Move On/' | relative_url }}) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to define a Sync Move On instruction in the RAPID program module. 
