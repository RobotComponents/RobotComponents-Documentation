---
layout: default
title: Controller Utility Components
nav_order: 2
has_children: true
# permalink: docs/utilities
has_toc: false
---

# **{{page.title}}**

## **Description**

Controller Utility components are used to build up a real-time connection to a virtual or real ABB robot controller.

The [**Get Controller**]({{ site.baseurl }}{% link docs/Controller Utility/Controller/Get Controller.md %}) component can be used to easily build up and define a connection to an available virtual or real ABB robot controller. 
Different pieces of information can then be extracted and updated using other components from this category. 
Also, the [**Remote Connection**]({{ site.baseurl }}{% link docs/Controller Utility/Remote Connection.md %}) component can be used to establish a remote connection with the defined controller which enables the user to upload an run RAPID code instantaneously.

## **Components**

[**Controller**]({{ site.baseurl }}{% link docs/Controller Utility/Controller/index.md %})**:** Used to connect to a real or virtual ABB robot controller and extract log messages from it.

[**Run Programs**]({{ site.baseurl }}{% link docs/Controller Utility/Run Programs/index.md %})**:** Used to get the task names and to run or upload RAPID programs directly on a real or virtual ABB robot controller.

[**Mechanical Unit Poses**]({{ site.baseurl }}{% link docs/Controller Utility/Mechanical Unit Poses/index.md %})**:** Used to get the current joint targets and robot targets from the ABB robot controller.

[**Task Poses**]({{ site.baseurl }}{% link docs/Controller Utility/Task Poses/index.md %})**:** Used to get the current poses (external axis planes, external joint positions, robot base frames, robot joint positions and robot tool planes) from the ABB robot controller.

[**Get Signals**]({{ site.baseurl }}{% link docs/Controller Utility/Get Signals/index.md %})**:** Used to get the signal of a defined analog or digital input or output from the ABB robot controller.

[**Set Signals**]({{ site.baseurl }}{% link docs/Controller Utility/Set Signals/index.md %})**:** Used to set the value of a defined analog or digital input or output of the ABB robot controller.

[**Read Domains**]({{ site.baseurl }}{% link docs/Controller Utility/Read Domains/index.md %})**:** Used to extract data from the configuration domain or RAPID domain of a real or virtual ABB robot controller.

[**Remote Connection**]({{ site.baseurl }}{% link docs/Controller Utility/Remote Connection.md %})**:** Establishes a remote connection with the controller to upload an run RAPID code directly on a virtual or real ABB robot controller.

[**Get Axis Values**]({{ site.baseurl }}{% link docs/Controller Utility/Get Axis Values.md %})**:** Get the current robot axis values from the ABB robot controller.

[**Get Plane**]({{ site.baseurl }}{% link docs/Controller Utility/Get Plane.md %})**:** Gets the position of a mechanical unit from the defined ABB robot controller.
