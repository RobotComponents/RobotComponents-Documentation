---
layout: default
title: Run Program
nav_order: 17
parent: Controller Utility Components
grand_parent: Robot Components Categories
has_toc: false
---

# **{{page.title}}**

## **Description**

[**Controller Utility**]({{ site.baseurl }}{% link docs/Controller Utility/index.md %})**:** Starts and stops RAPID programs directly on a real or virtual ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Input Parameters**

[**Controller**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Controller.md %}) **(C):** Controller as Controller

**Run (R):** Run as bool

**Stop (S):** Stop/Pause as bool

**Reset (R):** Resets the program pointer of all tasks as bool

## **Output Parameters**

**Status (S):** Controller status.
