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

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

**Run (R):** Run as bool

**Stop (S):** Stop/Pause as bool

**Reset (R):** Resets the program pointer of all tasks as bool

## **Output Parameters**

**Status (S):** Controller status.
