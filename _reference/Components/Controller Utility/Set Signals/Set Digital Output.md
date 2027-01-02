---
layout: post
title: Set Digital Output
nav_order: 1002006004
parent: Set Signals
grand_parent: Controller Utility Components
---


## **Description**

[**Set Signals**]({{ '/reference/Components/Controller Utility/Set Signals/index/' | relative_url }})**:** 
Changes the state of a defined digital output from an ABB robot controller in Realtime.

**Note**: The Access Levels of the defined digital output needs to be set to “all” in the robot controller for this component to work.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Change the state of a defined digital output of an ABB robot controller by using this component.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Defines the ABB robot controller that is connected to. A virtual or real ABB robot controller can be defined by using the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component.

**DO Name (N):** Defines the name of the digital output based on a text value. This needs to be the same name that is defined in the ABB robot controller for the digital output.

**Value (V):** Defines the state that sould be set for the digital output based on a boolean value.

**Update (U):** If set to true, the state of the digital output will be changed in the robot controller. It is recommended to use of button for this input parameter. 

## **Output Parameters**

**Signal (S):** Outputs the signal of the defined digital output. The signal value can be casted to a boolean and integer parameter. 

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Signal:** Opens a form to pick a digital output signal of the connected controller and sets the DO Name input.

