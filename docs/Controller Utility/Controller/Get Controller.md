---
layout: default
title: Get Controller
nav_order: 1
parent: Controller
grand_parent: Controller Utility Components
---

# **{{page.title}}**

## **Description**

[**Controller**]({{ site.baseurl }}{% link docs/Controller Utility/Controller/index.md %})**:** 
Connects to a real or virtual ABB robot controller and extracts data from it.

## **Input Parameters**

**Update (U):** Defines if the connection to the ABB robot controller will be constantly updated based on a boolean value. This is needed for real-time communication.

## **Output Parameters**

[**Controller**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Controller.md %}) **(C):** Contains information about the connected ABB Controller.

## **Menu Items**

Through the right-click menu of the component additional options are available:

**Pick Controller:** Select an active ABB Controller to connect to.