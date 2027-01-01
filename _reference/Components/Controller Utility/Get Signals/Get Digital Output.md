---
layout: post
title: Get Digital Output
nav_order: 1002005004
parent: Get Signals
grand_parent: Controller Utility Components
---


## **Description**

[**Get Signals**]({% link _reference/Components/Controller Utility/Get Signals/index.md %})**:** 
Gets the signal of a defined digital output from an ABB robot controller.

## **Input Parameters**

[**Controller**]({% link _reference/Parameters/Controllers/Controller.md %}) **(C):** Defines the ABB robot controller that is connected to. A virtual or real ABB robot controller can be defined by using the [Get Controller]({% link _reference/Components/Controller Utility/Controller/Get Controller.md %}) component.

**DO Name (N):** Defines the name of the digital output based on a text value. This needs to be the same name that is defined in the ABB robot controller for the digital output.

## **Output Parameters**

**Signal (S):** Contains the signal of the defined digital output. The signal value can be casted to a boolean and integer parameter.