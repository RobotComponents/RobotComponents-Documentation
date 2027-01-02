---
layout: post
title: Sync Move Off
nav_order: 1005900001
parent: Multi Move Components
grand_parent: Robot Components Categories
---


## **Description**


[**Multi Move Action**]({{ '/reference/Components/Multi Move/index/' | relative_url }})**:** 
Defines an instruction that ends a sequence of synchronized movements.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the [Sync Move Off]({{ '/reference/Parameters/Actions/Instructions/Sync Move Off/' | relative_url }}) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to define a Sync Move Off instruction in the RAPID program module.


## **Input Parameters**

**Sync ID (ID):** Defines the variable name of the synchronization point (syncident) based on a text value. Each name needs to be unique. The first letter should not be a number. Do not use special characters.

## **Output Parameters**

[**Sync Move Off**]({{ '/reference/Parameters/Actions/Instructions/Sync Move Off/' | relative_url }}) **(SMOFF):** Contains the data of a Sync Move Off instruction.
