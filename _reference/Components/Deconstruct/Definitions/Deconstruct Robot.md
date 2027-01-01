---
layout: post
title: Deconstruct Robot
nav_order: 1003002006
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({% link _reference/Components/Deconstruct/index.md %})**:** 
Deconstructs a [Robot]({% link _reference/Parameters/Definitions/Robot.md %}) into its parameters.

## **Input Parameters**

[**Robot**]({% link _reference/Parameters/Definitions/Robot.md %}) **(R):** Defines the [Robot]({% link _reference/Parameters/Definitions/Robot.md %}) to deconstruct.

## **Output Parameters**

**Name (N):** Contains the robot name as a string value.

**Mesh (M):** Contains the robot mesh as a list of meshes. For a six-axis robot, this would make regularly a list of seven meshes. One mesh for the robot base and an additional mesh for every robot axis.

[**Kinematic Parameters**]({% link _reference/Parameters/Definitions/Robot Kinematic Parameters.md %}) **(KP):** Contains the robot kinematic parameters of the deconstructed robot. The kinematic parameters contain the robot axis planes and the mounting frame of the robot.

**Axis Limits (AL):** Contains the robot axis limits as a list of intervals. The count of this list should be equal to six since an axis limit has to be defined for every axis.

**Position Plane (PP):** Contains the position plane of the robot as a plane. In the case if an external linear axes is moving the robot. The position plane is location of the robot when the external axes values are zero. 

[**Robot Tool**]({% link _reference/Parameters/Definitions/Robot Tool.md %}) **(RT):** Contains the [Robot Tool]({% link _reference/Parameters/Definitions/Robot Tool.md %}) of the deconstructed robot. 

[**External Axes**]({% link _reference/Parameters/Definitions/External Axis.md %}) **(EA):** Contains the [External Axis]({% link _reference/Parameters/Definitions/External Axis.md %}) of the robot.

