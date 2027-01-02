---
layout: post
title: Deconstruct Joint Target
nav_order: 1003001003
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Joint Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) into its parameters.

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Joint Target into its parameters: plug the Joint Target output of a [Joint Target]({{ '/reference/Components/Code Generation/Declarative Actions/Joint Target/' | relative_url }}) component into the Joint Target input. It outputs the variable name, the Robot Joint Position and the External Joint Position of the deconstructed joint target; plug these back into the corresponding inputs of a [Joint Target]({{ '/reference/Components/Code Generation/Declarative Actions/Joint Target/' | relative_url }}) component to rebuild it, or use them for inspection.

## **Input Parameters**

[**Joint Target**]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) **(JT):** Defines the [Joint Target]({{ '/reference/Components/Code Generation/Declarative Actions/Joint Target/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Name (N):** Contains the variable name of the deconstructed Joint Target.

**[Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) (RJ):** Contains the [Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) of the deconstructed Joint Target.

**[External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) (EJ):** Contains the [External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) of the deconstructed Joint Target.
