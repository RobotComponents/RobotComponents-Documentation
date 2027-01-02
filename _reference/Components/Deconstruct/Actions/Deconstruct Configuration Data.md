---
layout: post
title: Deconstruct Configuration Data
nav_order: 1003001001
parent: Action Deconstructors
grand_parent: Deconstruct Components
has_toc: false
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** Deconstructs a Configuration Data component into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Configuration Data into its parameters: plug the Configuration Data output of a [Configuration Data]({{ '/reference/Components/Code Generation/Declarative Actions/Configuration Data/' | relative_url }}) component or the Configuration Data output of a [Deconstruct Robot Target]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Robot Target/' | relative_url }}) component into the Configuration Data input. It outputs the variable name together with the current quadrants of axis 1, axis 4 and axis 6 and the robot configuration `CFX` as numbers, which can be plugged back into the corresponding inputs of a [Configuration Data]({{ '/reference/Components/Code Generation/Declarative Actions/Configuration Data/' | relative_url }}) component or used to inspect the robot configuration of a target.

## **Input Parameters**

[**Configuration Data**]({{ '/reference/Parameters/Actions/Declarations/Configuration Data/' | relative_url }}) **(CD):** Configuration Data as Configuration Data or as a Number

## **Output Parameters**

**Name (N):** Name as string

**CF1 (CF1):** The current quadrant of axis 1 as a number

**CF4 (CF4):** The current quadrant of axis 4 as a number

**CF6 (CF6):** The current quadrant of axis 6 as a number

**CFX (CFX):** The current robot configuration as a number
