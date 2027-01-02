---
layout: post
title: Get Log
nav_order: 1002001002
parent: Controller
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Controller**]({{ '/reference/Components/Controller Utility/Controller/index/' | relative_url }})**:** Connects to a real or virtual ABB controller and extracts the log messages from it.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input of this component to connect to a real or virtual ABB controller and extract its log messages. The Log (L) output returns the controller log as a list of text strings, which can be plugged into a panel or other text-consuming components to inspect the controller messages.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

## **Output Parameters**

**Log (L):** Resulting log
