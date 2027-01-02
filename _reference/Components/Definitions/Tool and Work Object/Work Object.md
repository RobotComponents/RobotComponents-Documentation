---
layout: post
title: Work Object
nav_order: 1004003003
parent: Tool and Work Object
grand_parent: Definition Components
---


## **Description**

[**Definition**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** 
Defines a work object. 

## **Usage**

[**Definitions**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** **Note:** You can use the [Quaternion to Plane]({{ '/reference/Components/Utility/Calibration/Quaternion to Plane/' | relative_url }}) component to define the work object plane from calibration data. 

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the [Work Object]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) output parameter of this component into the Work Object input parameter of the [Move]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }}) component to set a work object of a robot movement instruction. This will also add a work object data to the RAPID System module.

## **Input Parameters**

**Name (N):** Defines the work object name based on a text value. This name must be unique and shouldn't start with a number or use special characters.

**Plane (WP):** Defines the work objects plane. In case you attach and external axis to the work object you have to defined the work object plane relative to the axis plane. 

[**External Axis**]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) **(EA):** Defines the external axis of the work object. A custom external axis can be created by using the [External Rotational Axis]({{ '/reference/Components/Definitions/External Axes/External Rotational Axis/' | relative_url }}) or [External Linear Axis]({{ '/reference/Components/Definitions/External Axes/External Linear Axis/' | relative_url }}) component. This input parameter is optional. By default this input parameter is empty and a fixed work object will be created. In case an external axis is attached to the work object a movable work object will be created. An external axis that moves a Robot cannot be attached to a Work Object. 

## **Output Parameters**

[**Work Object**]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) **(WO):** Contains the work object information.
