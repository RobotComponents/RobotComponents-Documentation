---
layout: default
title: Get Controller
nav_order: 1
parent: Controller Utility Components
grand_parent: Robot Components Categories
---

# **{{page.title}}**

## **Description**

[**Controller Utility**]({{ site.baseurl }}{% link docs/Controller Utility/index.md %})**:** 
Connects to a real or virtual ABB IRC5 robot controller and extracts data from it.

## **Input Parameters**

**Update (U):** Defines if the connection to the ABB IRC5 robot controller will be constantly updated based on a boolean value. This is needed for real-time communication.

## **Output Parameters**

[**Controller**]({{ site.baseurl }}{% link docs/Parameters/Controllers/Controller.md %}) **(C):** Contains information about the connected ABB IRC5 Controller.

## **Menu Items**

Through the right-click menu of the component additional options are available:

**Pick Controller:** Select an active ABB IRC5 Controller to connect to.