---
layout: post
title: Configuration Data
nav_order: 1001001001
parent: Declarative Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Declarative Action**]({{ '/reference/Components/Code Generation/Declarative Actions/index/' | relative_url }})**:** Defines a configuration data declaration for robot targets.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** This component defines a configuration data (confdata) declaration for robot targets from a name and the quadrant values `CF1`, `CF4`, `CF6` and `CFX`. Plug the Configuration Data (CD) output of this component into the Configuration Data input of the [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) component to set the robot configuration of that target; this will also add a confdata declaration to the RAPID program module. The output can also be plugged directly into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component.

## **Input Parameters**

**Name (N):** Name of the Configuration Data as text

**CF1 (CF1):** The current quadrant of axis 1 as a number

**CF4 (CF4):** The current quadrant of axis 4 as a number

**CF6 (CF6):** The current quadrant of axis 6 as a number

**CFX (CFX):** The current robot configuration as a number

## **Output Parameters**

[**Configuration Data**]({{ '/reference/Parameters/Actions/Declarations/Configuration Data/' | relative_url }}) **(CD):** Resulting Configuration Data declaration
