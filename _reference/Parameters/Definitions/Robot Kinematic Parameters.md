---
layout: post
title: Robot Kinematic Parameters
nav_order: 2002900006
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of the **Robot Kinematic Parameters**.

## **Constructors**

[**Robot Kinematic Parameters**]({{ '/reference/Components/Definitions/Robots/Robot Kinematic Parameters/' | relative_url }})

## **Deconstructors**

[**Deconstruct Robot Kinematic Parameters**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot Kinematic Parameters/' | relative_url }})

## **Casting methods**
### **Cast from**

**Cast <u>from</u>** a **[Robot]({{ '/reference/Parameters/Definitions/Robot/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot parameter. The kinematic parameters of the robot are used.

### **Cast to**

This parameter has no cast to methods.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: A1, A2, A3, B, C1, C2, C3, C4. When the parameter is deserialized, it is reconstructed from these values.
