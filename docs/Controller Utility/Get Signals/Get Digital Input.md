---
layout: default
title: Get Digital Input
nav_order: 1
parent: Get Signals
grand_parent: Controller Utility Components
---

# **{{page.title}}**

## **Description**

[**Get Signals**]({{ site.baseurl }}{% link docs/Controller Utility/Get Signals/index.md %})**:** 
Gets the signal of a defined digital input from an ABB robot controller.

## **Input Parameters**

[**Controller**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Controller.md %}) **(C):** Defines the ABB robot controller that is connected to. A virtual or real ABB robot controller can be defined by using the [Get Controller]({{ site.baseurl }}{% link docs/Controller Utility/Controller/Get Controller.md %}) component.

**DI Name (N):** Defines the name of the digital input based on a text value. This needs to be the same name that is defined in the ABB robot controller for the digital input.

## **Output Parameters**

**Signal (S):** Contains the signal of the defined digital input. The signal value can be casted to a boolean and integer parameter. 