---
layout: post
title: Components
nav_order: 1
has_children: true
has_toc: false
---

## **Description**

Components are the Grasshopper components of the Robot Components plugin. They are used to create toolpaths, simulate robotic motion, generate RAPID code for an ABB robot controller, and build up a real-time connection to an ABB robot controller.

## **Overview**

[**Code Generation Components**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** These components are used to generate the RAPID program and system modules for an ABB robot controller which can be copied manually or uploaded and run by using [Controller Utility]({{ '/reference/Components/Controller Utility/index/' | relative_url }}) components. Furthermore, movement instructions can be simulated visually in Rhino by using [Simulation]({{ '/reference/Components/Simulation/index/' | relative_url }}) components.

[**Controller Utility Components**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** These components are used to build up a real-time connection to an ABB robot controller.

[**Deconstruct Components**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** These components are used to deconstruct [Simulation]({{ '/reference/Components/Simulation/index/' | relative_url }}) and [Definitions]({{ '/reference/Components/Definitions/index/' | relative_url }}) components into their parameters.

[**Definitions Components**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** These components are used to define robots and robot tools which are needed for [Code Generation]({{ '/reference/Components/Code Generation/index/' | relative_url }}) and [Simulation]({{ '/reference/Components/Simulation/index/' | relative_url }}).

[**Multi Move Components**]({{ '/reference/Components/Multi Move/index/' | relative_url }})**:** These components are used to create RAPID programs for Multi Move tasks. Multi Move components are an extension of the components in the [Code Generation]({{ '/reference/Components/Code Generation/index/' | relative_url }}) category and need to be combined with other [Code Generation]({{ '/reference/Components/Code Generation/index/' | relative_url }}) components to create a Multi Move program.

[**Simulation Components**]({{ '/reference/Components/Simulation/index/' | relative_url }})**:** These components are used to visually approximate the movement behavior of the robot before running the RAPID program and system modules on an ABB robot controller.

[**Utility Components**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** These components support other component categories with extra functionality.

**NOTE:** By selecting **Documentation** from the right-click menu of any robot components component in Grasshopper, the corresponding documentation page opens up in the browser.
