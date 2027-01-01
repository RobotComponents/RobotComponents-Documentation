---
layout: post
title: Simulation Components
nav_order: 1006000000
has_children: true
has_toc: false
---

## **Description**

Simulation components are used to visually approximate the movement behavior of the robot before running the RAPID main and base code on the robot controller.
To simulate the robot movement path all [Actions]({% link _reference/Components/Code Generation/index.md %}) from the [Code Generation]({% link _reference/Components/Code Generation/index.md %}) category 
can be plugged into the [Path Generator]({% link _reference/Components/Simulation/Path Generator.md %})component which also generates 
corresponding axis values for every path position. To visualize the robot geometry inside of Rhino the [Forward Kinematics]({% link _reference/Components/Simulation/Forward Kinematics.md %}) component can be used by feeding in any axis values.

## **Overview**

[**Forward Kinematics**]({% link _reference/Components/Simulation/Forward Kinematics.md %})**:** Computes the position of the end-effector of a defined ABB robot based on a set of given axis values. It can be also used for visualizing the robot mesh inside of Rhino.

[**Inverse Kinematics**]({% link _reference/Components/Simulation/Inverse Kinematics.md %})**:** Computes the axis values for a defined ABB robot based on an Action: Target.

[**Path Generator**]({% link _reference/Components/Simulation/Path Generator.md %})**:** Generates and displays the movement path for a defined ABB robot based on a list of Actions. It can be also used for visually simulating and animating the robot movement inside of Rhino by using the Forward Kinematics component.
