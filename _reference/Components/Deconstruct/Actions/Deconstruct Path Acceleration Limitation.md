---
layout: post
title: Deconstruct Path Acceleration Limitation
nav_order: 1003001005
parent: Action Deconstructors
grand_parent: Deconstruct Components
has_toc: false
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** Deconstructs a Path Acceleration Limitation into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Path Acceleration Limitation into its parameters: plug the Path Acceleration Limitation output of a [Path Acceleration Limitation]({{ '/reference/Components/Code Generation/Instructive Actions/Path Acceleration Limitation/' | relative_url }}) component into the Path Acceleration Limitation input. It outputs whether acceleration and deceleration are limited (booleans) and the absolute acceleration and deceleration limitation values in m/s^2, which can be plugged back into the corresponding inputs of a [Path Acceleration Limitation]({{ '/reference/Components/Code Generation/Instructive Actions/Path Acceleration Limitation/' | relative_url }}) component or used to inspect the acceleration settings.

## **Input Parameters**

[**Path Acceleration Limitation**]({{ '/reference/Parameters/Actions/Instructions/Path Acceleration Limitation/' | relative_url }}) **(PAL):** Path Acceleration Limitation as Path Acceleration Limitation

## **Output Parameters**

**Acceleration Limitation (AL):** Specifies whether or not the acceleration is limited as a Boolean.

**Acceleration Max (AM):** The absolute value of the acceleration limitation in m/s^2 as a Number.

**Deceleration Limitation (DL):** Specifies whether or not the deceleration is limited as a Boolean.

**Deceleration Max (DM):** The absolute value of the deceleration limitation in m/s^2 as a Number.
