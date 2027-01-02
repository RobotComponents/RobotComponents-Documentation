---
layout: post
title: Get Task Names
nav_order: 1002002001
parent: Run Programs
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Run Programs**]({{ '/reference/Components/Controller Utility/Run Programs/index/' | relative_url }})**:** Gets the task names from an ABB robot controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input to get the names of all RAPID tasks defined on the connected ABB robot controller. The Name (N) output returns the task names as a list of text, which can be plugged into a panel or a value list to pick the task for the [Upload Program]({{ '/reference/Components/Controller Utility/Run Programs/Upload Program/' | relative_url }}) component.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

## **Output Parameters**

**Name (N):** Name of the tasks as text
