---
layout: default
title: Set Analog Output
nav_order: 20
parent: Controller Utility Components
grand_parent: Robot Components Categories
has_toc: false
---

# **{{page.title}}**

## **Description**

[**Controller Utility**]({{ site.baseurl }}{% link docs/Controller Utility/index.md %})**:** Changes the state of a defined analog output from an ABB controller in realtime.

**Note:** This component uses the ABB PC SDK.

## **Input Parameters**

**Controller (C):** Controller to connected to as Controller

**Name (N):** Name of the Analog Output Signal as text

**Value (V):** State of the Analog Output as a number

**Update (U):** Updates the Analog Input as bool

## **Output Parameters**

[**Signal**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Signal.md %}) **(S):** Analog Output Signal
