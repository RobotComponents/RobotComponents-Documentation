---
layout: post
title: Get Analog Output
nav_order: 1002005002
parent: Get Signals
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Get Signals**]({{ '/reference/Components/Controller Utility/Get Signals/index/' | relative_url }})**:** Gets the signal of a defined analog output from an ABB controller.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input and supply the name of an analog output of the robot controller as text to the Name (N) input to read its current value in realtime. The Signal (S) output returns the analog output signal as a Signal parameter, which can be cast to a number for use elsewhere in the definition. The component shows a warning if the controller is empty or the signal name is not found on the controller.

## **Input Parameters**

**Controller (C):** Controller to be connected to as Controller

**Name (N):** Analog Output Name as text

## **Output Parameters**

[**Signal**]({{ '/reference/Parameters/Controllers/Signal/' | relative_url }}) **(S):** Analog Output Signal

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Signal:** Opens a form to pick an analog output signal of the connected controller and sets the Name input.

