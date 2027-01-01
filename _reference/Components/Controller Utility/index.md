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

The [**Get Controller**]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component can be used to easily build up and define a connection to an available virtual or real ABB robot controller. 
Different pieces of information can then be extracted and updated using other components from this category. 

## **Overview**

[**Controller**]({{ '/reference/Components/Controller Utility/Controller/index/' | relative_url }})**:** Used to connect to a real or virtual ABB robot controller and extract log messages from it.

[**Run Programs**]({{ '/reference/Components/Controller Utility/Run Programs/index/' | relative_url }})**:** Used to get the task names and to run or upload RAPID programs directly on a real or virtual ABB robot controller.

[**Mechanical Unit Poses**]({{ '/reference/Components/Controller Utility/Mechanical Unit Poses/index/' | relative_url }})**:** Used to get the current joint targets and robot targets from the ABB robot controller.

[**Task Poses**]({{ '/reference/Components/Controller Utility/Task Poses/index/' | relative_url }})**:** Used to get the current poses (external axis planes, external joint positions, robot base frames, robot joint positions and robot tool planes) from the ABB robot controller.

[**Get Signals**]({{ '/reference/Components/Controller Utility/Get Signals/index/' | relative_url }})**:** Used to get the signal of a defined analog or digital input or output from the ABB robot controller.

[**Set Signals**]({{ '/reference/Components/Controller Utility/Set Signals/index/' | relative_url }})**:** Used to set the value of a defined analog or digital input or output of the ABB robot controller.

[**Read Domains**]({{ '/reference/Components/Controller Utility/Read Domains/index/' | relative_url }})**:** Used to extract data from the configuration domain or RAPID domain of a real or virtual ABB robot controller.
