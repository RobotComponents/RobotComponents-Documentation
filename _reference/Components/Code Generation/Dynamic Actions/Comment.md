---
layout: post
title: Comment
nav_order: 1001003002
parent: Dynamic Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Dynamic Action**]({{ '/reference/Components/Code Generation/Dynamic Actions/index/' | relative_url }})**:** Defines a single comment line in the RAPID program module.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the [Comment]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) output parameter of this component into the [Actions]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) input parameter of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to generate a single comment line in the RAPID program module.

## **Input Parameters**

**Text (T):** Defines the content of the comment based on a text value.

**Type (T):** Defines the type of the comment. Use `0` for adding a comment for instructions in the RPAID programm module. Use `1` for adding a comment for declarations in the RAPID program module. In case this input is left empty and an input is defined for the Text parameter, a value list will automatically be created. You can select `Instruction` or `Declaration` from the value list to define the desired Comment type. 

## **Output Parameters**

[**Comment**]({{ '/reference/Parameters/Actions/Dynamic/Comment/' | relative_url }}) **(C):** Contains the defined comment for the RAPID program module based on the text input of this component.
