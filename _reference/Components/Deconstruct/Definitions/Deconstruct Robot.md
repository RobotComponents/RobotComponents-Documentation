---
layout: post
title: Deconstruct Robot
nav_order: 1003002006
parent: Definition Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Robot]({{ '/reference/Parameters/Definitions/Robot/' | relative_url }}) into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Robot into its parameters: plug the Robot output of a Robot or Robot Preset component into the Robot input. It outputs the robot name, the robot meshes (base plus one mesh per axis), the kinematic parameters, the axis limits, the position plane, the robot tool and the external axes. These outputs can be plugged back into the corresponding inputs of a [Robot]({{ '/reference/Components/Definitions/Robots/Robot/' | relative_url }}) component to rebuild the robot, or into the corresponding deconstruct components (Deconstruct Robot Kinematic Parameters, Deconstruct Robot Tool, Deconstruct External Linear Axis, Deconstruct External Rotational Axis) for further inspection.

## **Input Parameters**

[**Robot**]({{ '/reference/Parameters/Definitions/Robot/' | relative_url }}) **(R):** Defines the [Robot]({{ '/reference/Parameters/Definitions/Robot/' | relative_url }}) to deconstruct.

## **Output Parameters**

**Name (N):** Contains the robot name as a string value.

**Mesh (M):** Contains the robot mesh as a list of meshes. For a six-axis robot, this would make regularly a list of seven meshes. One mesh for the robot base and an additional mesh for every robot axis.

[**Kinematic Parameters**]({{ '/reference/Parameters/Definitions/Robot Kinematic Parameters/' | relative_url }}) **(KP):** Contains the robot kinematic parameters of the deconstructed robot. The kinematic parameters contain the robot axis planes and the mounting frame of the robot.

**Axis Limits (AL):** Contains the robot axis limits as a list of intervals. The count of this list should be equal to six since an axis limit has to be defined for every axis.

**Position Plane (PP):** Contains the position plane of the robot as a plane. In the case if an external linear axes is moving the robot. The position plane is location of the robot when the external axes values are zero. 

[**Robot Tool**]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) **(RT):** Contains the [Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) of the deconstructed robot. 

[**External Axes**]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) **(EA):** Contains the [External Axis]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) of the robot.
