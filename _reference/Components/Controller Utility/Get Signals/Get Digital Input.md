---
layout: post
title: Get Digital Input
nav_order: 1002005003
parent: Get Signals
grand_parent: Controller Utility Components
---


## **Description**

[**Get Signals**]({{ '/reference/Components/Controller Utility/Get Signals/index/' | relative_url }})**:** 
Gets the signal of a defined digital input from an ABB robot controller.

**Note:** This component uses the ABB PC SDK.
## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Defines the ABB robot controller that is connected to. A virtual or real ABB robot controller can be defined by using the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component.

**DI Name (N):** Defines the name of the digital input based on a text value. This needs to be the same name that is defined in the ABB robot controller for the digital input.

## **Output Parameters**

**Signal (S):** Contains the signal of the defined digital input. The signal value can be casted to a boolean and integer parameter. 