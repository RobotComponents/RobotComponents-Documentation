---
layout: post
title: Get Controller
nav_order: 1002001001
parent: Controller
grand_parent: Controller Utility Components
---


## **Description**

[**Controller**]({{ '/reference/Components/Controller Utility/Controller/index/' | relative_url }})**:** 
Connects to a real or virtual ABB robot controller and extracts data from it.

**Note:** This component uses the ABB PC SDK.
## **Input Parameters**

**Update (U):** Defines whether the connection to the ABB robot controller will be constantly updated based on a boolean value. This is needed for real-time communication.

## **Output Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Contains information about the connected ABB Controller.

## **Menu Items**

Through the right-click menu of the component additional options are available:

**Pick Controller:** Select an active ABB Controller to connect to.