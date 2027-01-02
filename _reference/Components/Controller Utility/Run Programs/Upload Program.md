---
layout: post
title: Upload Program
nav_order: 1002002003
parent: Run Programs
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Run Programs**]({{ '/reference/Components/Controller Utility/Run Programs/index/' | relative_url }})**:** Uploads RAPID modules directly to a real or virtual ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input, pick the target RAPID task with the "Pick Task" item in the right-click menu (the picked task name is shown as the component message, and the Name output of the [Get Task Names]({{ '/reference/Components/Controller Utility/Run Programs/Get Task Names/' | relative_url }}) component lists the available tasks), and supply the RAPID module as a list of code lines to the Module (M) input. Set the Upload (U) input to true, for example with a button, to upload the module to that task of the controller. The Status (S) output returns the controller status as text.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

**Upload (U):** Upload as bool

**Module (M):** Module as a list with code lines

## **Output Parameters**

**Status (S):** Controller status

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Task:** Opens a form to pick a RAPID task of the connected controller; the picked task name is shown as the component message.

