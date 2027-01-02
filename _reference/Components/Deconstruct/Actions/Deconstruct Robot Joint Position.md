---
layout: post
title: Deconstruct Robot Joint Position
nav_order: 1003001006
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs a [Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) into its parameters. 

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs a Robot Joint Position into its parameters: plug the Robot Joint Position output of a [Robot Joint Position]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Joint Position/' | relative_url }}) component (or of a [Deconstruct Joint Target]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Joint Target/' | relative_url }}) component) into the Robot Joint Position input. It outputs the variable name and the positions of the six robot joints (`RJ1` to `RJ6`) in degrees, which can be plugged into the corresponding inputs of a [Robot Joint Position]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Joint Position/' | relative_url }}) component or used to inspect the joint values of a joint target.

## **Input Parameters**

[**Robot Joint Position**]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) **(RJ):** Defines the [Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Name (N):** Contains the variable name of the deconstructed Robot Joint Position.

**Robot Joint Position 1 (RJ1):** Contains the position of robot axis 1 in degrees.

**Robot Joint Position 2 (RJ2):** Contains the position of robot axis 2 in degrees.

**Robot Joint Position 3 (RJ3):** Contains the position of robot axis 3 in degrees.

**Robot Joint Position 4 (RJ4):** Contains the position of robot axis 4 in degrees.

**Robot Joint Position 5 (RJ5):** Contains the position of robot axis 5 in degrees.

**Robot Joint Position 6 (RJ6):** Contains the position of robot axis 6 in degrees.
