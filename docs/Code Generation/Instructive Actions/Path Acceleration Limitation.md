---
layout: default
title: Path Acceleration Limitation
nav_order: 10
parent: Instructive Actions
grand_parent: Code Generation Components
has_toc: false
---

# **{{page.title}}**

## **Description**

[**Instructive Action**]({{ site.baseurl }}{% link docs/Code Generation/Instructive Actions/index.md %})**:** Defines an instruction used to set or reset limitations on TCP acceleration and/or TCP deceleration along the movement path.

## **Input Parameters**

**Acceleration Limitation (AL):** Specifies whether or not the acceleration is limited as a Boolean.

**Acceleration Max (AM):** Defines the absolute value of the acceleration limitation in m/s^2 as a Number.

**Deceleration Limitation (DL):** Specifies whether or not the deceleration is limited as a Boolean.

**Deceleration Max (DM):** Defines the absolute value of the deceleration limitation in m/s^2 as a Number

## **Output Parameters**

[**Path Acceleration Limitation**]({{ site.baseurl }}{% link docs/Parameters/Actions/Path Acceleration Limitation.md %}) **(PAL):** Resulting Path Acceleration Limitation instruction
