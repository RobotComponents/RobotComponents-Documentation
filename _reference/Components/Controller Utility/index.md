---
layout: post
title: Controller Utility Components
nav_order: 1002000000
has_children: true
# permalink: docs/utilities
has_toc: false
---

## **Description**

Controller Utility components are used to build up a real-time connection to a virtual or real ABB robot controller.

The [**Get Controller**]({% link _reference/Components/Controller Utility/Controller/Get Controller.md %}) component can be used to easily build up and define a connection to an available virtual or real ABB robot controller. 
Different pieces of information can then be extracted and updated using other components from this category. 

## **Overview**

[**Controller**]({% link _reference/Components/Controller Utility/Controller/index.md %})**:** Used to connect to a real or virtual ABB robot controller and extract log messages from it.

[**Run Programs**]({% link _reference/Components/Controller Utility/Run Programs/index.md %})**:** Used to get the task names and to run or upload RAPID programs directly on a real or virtual ABB robot controller.

[**Mechanical Unit Poses**]({% link _reference/Components/Controller Utility/Mechanical Unit Poses/index.md %})**:** Used to get the current joint targets and robot targets from the ABB robot controller.

[**Task Poses**]({% link _reference/Components/Controller Utility/Task Poses/index.md %})**:** Used to get the current poses (external axis planes, external joint positions, robot base frames, robot joint positions and robot tool planes) from the ABB robot controller.

[**Get Signals**]({% link _reference/Components/Controller Utility/Get Signals/index.md %})**:** Used to get the signal of a defined analog or digital input or output from the ABB robot controller.

[**Set Signals**]({% link _reference/Components/Controller Utility/Set Signals/index.md %})**:** Used to set the value of a defined analog or digital input or output of the ABB robot controller.

[**Read Domains**]({% link _reference/Components/Controller Utility/Read Domains/index.md %})**:** Used to extract data from the configuration domain or RAPID domain of a real or virtual ABB robot controller.
