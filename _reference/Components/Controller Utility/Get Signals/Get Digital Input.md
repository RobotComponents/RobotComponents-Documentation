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

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input and supply the name of a digital input of the robot controller as text to the DI Name (N) input to read its current state in realtime. The Signal (S) output returns the digital input signal, which can be cast to a boolean or integer parameter for use elsewhere in the definition. The component shows a warning if the controller is empty or the signal name is not found on the controller.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Defines the ABB robot controller that is connected to. A virtual or real ABB robot controller can be defined by using the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component.

**DI Name (N):** Defines the name of the digital input based on a text value. This needs to be the same name that is defined in the ABB robot controller for the digital input.

## **Output Parameters**

**Signal (S):** Contains the signal of the defined digital input. The signal value can be casted to a boolean and integer parameter.

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Signal:** Opens a form to pick a digital input signal of the connected controller and sets the DI Name input.

