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

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component defines an instruction that sets or resets limitations on TCP acceleration and/or TCP deceleration along the movement path, using booleans to activate each limitation and numbers for the maximum acceleration and deceleration in m/s^2. Plug the Path Acceleration Limitation (PAL) output of this component into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to add this instruction to the RAPID program module.

## **Input Parameters**

**Acceleration Limitation (AL):** Specifies whether or not the acceleration is limited as a Boolean.

**Acceleration Max (AM):** Defines the absolute value of the acceleration limitation in m/s^2 as a Number.

**Deceleration Limitation (DL):** Specifies whether or not the deceleration is limited as a Boolean.

**Deceleration Max (DM):** Defines the absolute value of the deceleration limitation in m/s^2 as a Number

## **Output Parameters**

[**Path Acceleration Limitation**]({{ '/reference/Parameters/Actions/Instructions/Path Acceleration Limitation/' | relative_url }}) **(PAL):** Resulting Path Acceleration Limitation instruction
