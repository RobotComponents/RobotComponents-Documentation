---
layout: post
title: Deconstruct External Joint Position
nav_order: 1003001002
parent: Action Deconstructors
grand_parent: Deconstruct Components
---


## **Description**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** 
Deconstructs an [External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) into its parameters. 

## **Usage**

[**Deconstruct**]({{ '/reference/Components/Deconstruct/index/' | relative_url }})**:** This component deconstructs an External Joint Position into its parameters: plug the External Joint Position output of an [External Joint Position]({{ '/reference/Components/Code Generation/Declarative Actions/External Joint Position/' | relative_url }}) component (or of a Deconstruct Joint Target or [Deconstruct Robot Target]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Robot Target/' | relative_url }}) component) into the External Joint Position input. It outputs the variable name and the positions of the six external logical axes A to F (`EJa` to `EJf`) in degrees or mm, which can be plugged into the corresponding inputs of an [External Joint Position]({{ '/reference/Components/Code Generation/Declarative Actions/External Joint Position/' | relative_url }}) component or used to inspect the external axis values of a joint target.

## **Input Parameters**

[**External Joint Position**]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) **(EJ):** Defines the [External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) to be deconstructed.

## **Output Parameters**

**Name (N):** Contains the variable name of the deconstructed External Joint Position.

**External Joint Position A (EJa):** Contains the position of external logical axis A in degrees or mm.

**External Joint Position B (EJb):** Contains the position of external logical axis B in degrees or mm.

**External Joint Position C (EJc):** Contains the position of external logical axis C in degrees or mm.

**External Joint Position D (EJd):** Contains the position of external logical axis D in degrees or mm.

**External Joint Position E (EJe):** Contains the position of external logical axis E in degrees or mm.

**External Joint Position F (EJf):** Contains the position of external logical axis F in degrees or mm.
