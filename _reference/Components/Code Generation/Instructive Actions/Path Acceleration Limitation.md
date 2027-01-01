---
layout: post
title: Path Acceleration Limitation
nav_order: 1001002005
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Instructive Action**]({{ '/reference/Components/Code Generation/Instructive Actions/index/' | relative_url }})**:** Defines an instruction used to set or reset limitations on TCP acceleration and/or TCP deceleration along the movement path.

## **Input Parameters**

**Acceleration Limitation (AL):** Specifies whether or not the acceleration is limited as a Boolean.

**Acceleration Max (AM):** Defines the absolute value of the acceleration limitation in m/s^2 as a Number.

**Deceleration Limitation (DL):** Specifies whether or not the deceleration is limited as a Boolean.

**Deceleration Max (DM):** Defines the absolute value of the deceleration limitation in m/s^2 as a Number

## **Output Parameters**

[**Path Acceleration Limitation**]({{ '/reference/Parameters/Actions/Instructions/Path Acceleration Limitation/' | relative_url }}) **(PAL):** Resulting Path Acceleration Limitation instruction
