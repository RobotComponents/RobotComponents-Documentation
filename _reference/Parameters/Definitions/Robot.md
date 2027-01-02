---
layout: post
title: Robot
nav_order: 2002900008
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of a **Robot**.

## **Constructors**

[**Robot**]({{ '/reference/Components/Definitions/Robots/Robot/' | relative_url }})

## **Deconstructors**

[**Deconstruct Robot**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **Mechanical Unit parameter:** Constructs an {{page.title}} parameter from a Mechanical Unit parameter. This is only possible if the {{page.title}} parameter was constructed from a Robot parameter.

### **Cast to**

**Cast <u>to</u>** a **Robot Kinematic Parameters parameter:** Cast to the Robot Kinematic Parameters parameter. Defines the kinematic parameters of the robot.

**Cast <u>to</u>** a **Robot Tool parameter:** Cast to the Robot Tool parameter. Defines the Robot Tool that is attached to the robot.

**Cast <u>to</u>** a **Mechanical Unit parameter:** Cast to the Mechanical Unit parameter. Casts the robot itself to a Mechanical Unit parameter (a robot is a mechanical unit).

## **Transformation methods**

Transformation methods are implemented for this parameter. It will transform all geometric properties of the {{page.title}} inlcuding the attached External Axes that move the {{page.title}}. External Axes that do not move the {{page.title}} will not be transformed. 

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Name, Meshes, Internal Axis Planes, Internal Axis Limits, Base Plane, Mounting Frame, RobotTool, Tool Plane, External Axis, External Axis Planes, External Axis Limits, Robot Kinematic Parameters, Balancing Device Rear Base, Has Balancing Device Rear Base, Balancing Device Upper Arm, Has Balancing Device Upper Arm, Parallel Rod, Has Parallel Rod. When the parameter is deserialized, it is reconstructed from these values.
