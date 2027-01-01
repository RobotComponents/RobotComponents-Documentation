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

## **Input Parameters**

**Controller (C):** Controller to connected to as Controller

**Name (N):** Name of the Analog Output Signal as text

**Value (V):** State of the Analog Output as a number

**Update (U):** Updates the Analog Input as bool

## **Output Parameters**

[**Signal**]({{ '/reference/Parameters/Controllers/Signal/' | relative_url }}) **(S):** Analog Output Signal
