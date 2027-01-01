---
layout: post
title: Code
nav_order: 1001003001
parent: Dynamic Actions
grand_parent: Code Generation Components
has_toc: false
---


## **Description**

[**Dynamic Action**]({{ '/reference/Components/Code Generation/Dynamic Actions/index/' | relative_url }})**:**  This component defines manually an instruction or declaration for a RAPID program module.

## **Input Parameters**

**Code (C):** Defines the content of the code line based on a text value.

**Type (T):** Defines the type of the code line. Use `0` for adding a code line as instruction in the RPAID program module. Use `1` for adding a code line as declaration in the RAPID program module. In case this input is left empty and an input is defined for the Text parameter, a value list will automatically be created. You can select `Instruction` or `Declaration` from the value list to define the desired Code Line type. 

## **Output Parameters**

[**Code**]({{ '/reference/Parameters/Actions/Dynamic/Code Line/' | relative_url }}) **(C):** Contains the defined RAPID code for the RAPID program module.

## **Usage**

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** Plug the [Code Line]({{ '/reference/Parameters/Actions/Dynamic/Code Line/' | relative_url }}) output parameter of this component into the [Actions]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) input parameter of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to generate a custom single code line in the RAPID program module. 
