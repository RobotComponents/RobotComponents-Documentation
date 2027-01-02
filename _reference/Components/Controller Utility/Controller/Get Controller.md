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

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Place this component at the start of a Controller Utility definition to connect to a real or virtual ABB robot controller found on the network (it uses the ABB PC SDK). Set the Update (U) input to true, for example with a button, or use the "Pick Controller" item in the right-click menu to (re)select and log on to a controller; the component shows a warning when no controller is found or picked. Plug the Controller (C) output into the Controller (C) input of the other Controller Utility components (Get Log, the Get/Set Signals components, the pose components, the Read Domains components and the Run Programs components) that communicate with the robot.

## **Input Parameters**

**Update (U):** Defines whether the connection to the ABB robot controller will be constantly updated based on a boolean value. This is needed for real-time communication.

## **Output Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Contains information about the connected ABB Controller.

## **Menu Items**

Through the right-click menu of the component additional options are available:

**Pick Controller:** Select an active ABB Controller to connect to.
