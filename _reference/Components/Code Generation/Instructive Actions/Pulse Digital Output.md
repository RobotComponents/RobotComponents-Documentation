---
layout: post
title: Pulse Digital Output
nav_order: 1001002006
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** Defines an instruction to pulse a digital ouput signal.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component defines an instruction that pulses a digital output signal of the robot controller for a given length in seconds, setting the signal high or low. Plug the Pulse Digital Output (PDO) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add this instruction to the RAPID program module.

## **Input Parameters**

**High (H):** Specifies that the signal value should always be set to high independently of its current state as a Boolean.

**Length (L):** The length of the pulse in seconds as a Number.

**Name (N):** Name of the digital output as a Text

## **Output Parameters**

[**Pulse Digital Output**]({{ '/reference/Parameters/Actions/Instructions/Pulse Digital Output/' | relative_url }}) **(PDO):** Resulting Pulse Digital Output instruction
