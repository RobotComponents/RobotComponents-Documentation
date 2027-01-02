---
layout: post
title: Set Analog Output
nav_order: 1002006002
parent: Set Signals
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Set Signals**]({{ '/reference/Components/Controller Utility/Set Signals/index/' | relative_url }})**:** Changes the state of a defined analog output from an ABB controller in realtime.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input, define the name of the analog output in the Name (N) input and the new state as a number in the Value (V) input; set the Update (U) input to true to change the state of the analog output on the robot controller in realtime. The Signal (S) output returns the analog output signal, which can be cast to a number.

## **Input Parameters**

**Controller (C):** Controller to connected to as Controller

**Name (N):** Name of the Analog Output Signal as text

**Value (V):** State of the Analog Output as a number

**Update (U):** Updates the Analog Input as bool

## **Output Parameters**

[**Signal**]({{ '/reference/Parameters/Controllers/Signal/' | relative_url }}) **(S):** Analog Output Signal

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Signal:** Opens a form to pick an analog output signal of the connected controller and sets the Name input.

