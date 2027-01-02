---
layout: post
title: Get Digital Output
nav_order: 1002005004
parent: Get Signals
grand_parent: Controller Utility Components
---


## **Description**

[**Get Signals**]({{ '/reference/Components/Controller Utility/Get Signals/index/' | relative_url }})**:** 
Gets the signal of a defined digital output from an ABB robot controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input and supply the name of a digital output of the robot controller as text to the DO Name (N) input to read its current state in realtime. The Signal (S) output returns the digital output signal, which can be cast to a boolean or integer parameter for use elsewhere in the definition. The component shows a warning if the controller is empty or the signal name is not found on the controller.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Defines the ABB robot controller that is connected to. A virtual or real ABB robot controller can be defined by using the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component.

**DO Name (N):** Defines the name of the digital output based on a text value. This needs to be the same name that is defined in the ABB robot controller for the digital output.

## **Output Parameters**

**Signal (S):** Contains the signal of the defined digital output. The signal value can be casted to a boolean and integer parameter.

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Signal:** Opens a form to pick a digital output signal of the connected controller and sets the DO Name input.

