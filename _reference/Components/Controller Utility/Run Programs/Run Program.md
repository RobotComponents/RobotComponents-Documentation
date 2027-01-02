---
layout: post
title: Run Program
nav_order: 1002002002
parent: Run Programs
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Run Programs**]({{ '/reference/Components/Controller Utility/Run Programs/index/' | relative_url }})**:** Starts and stops RAPID programs directly on a real or virtual ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input and toggle the Run (R), Stop (S) and Reset (R) boolean inputs, for example with buttons, to start, stop/pause or reset the program pointer of all tasks directly on the real or virtual ABB controller. The Status (S) output returns the resulting controller status as text, and the component shows a warning when the requested action fails.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

**Run (R):** Run as bool

**Stop (S):** Stop/Pause as bool

**Reset (R):** Resets the program pointer of all tasks as bool

## **Output Parameters**

**Status (S):** Controller status.
