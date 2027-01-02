---
layout: post
title: Deconstruct Robot Target
nav_order: 1003001007
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Robot Target]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Robot Target into its parameters: plug the Robot Target output of a [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) component into the Robot Target input. It outputs the variable name, the target plane, the Configuration Data and the External Joint Position of the deconstructed robot target; plug the Configuration Data output into the Configuration Data input and the External Joint Position output into the External Joint Position input of a [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) component to rebuild it, or use the outputs to inspect the target.

## **Input Parameters**

[**Robot Target**]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) **(RT):** Defines the [Robot Target]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Name (N):** Contains the variable name of the deconstructed Robot Target.

**Plane (P):** Contains the target plane of the deconstructed Robot Target.

[**Configuration Data**]({{ '/reference/Parameters/Actions/Declarations/Configuration Data/' | relative_url }}) **(CD):** Contains the robot configuration of the deconstructed Robot Target as a Configuration Data.

**[External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) (EJ):** Contains the [External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) of the deconstructed Robot Target.
