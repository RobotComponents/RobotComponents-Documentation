---
layout: post
title: Read Rapid Domain
nav_order: 1002007002
parent: Read Domains
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Read Domains**]({{ '/reference/Components/Controller Utility/Read Domains/index/' | relative_url }})**:** Connects to a real or virtual ABB controller and extracts data from the rapid domain.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Use the Pick Path item in the right-click menu to open a form that navigates the RAPID domain of the connected controller and sets the Task, Module and Symbol inputs. Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input and fill the Task (T), Module (M) and Symbol (S) inputs with the names of a RAPID task, module and symbol to read the symbol's data from the connected ABB controller. The Data (D) output returns the resulting value as text.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

**Task (T):** The task name as Text

**Module (M):** The module name as Text

**Symbol (S):** The symbol name as Text

## **Output Parameters**

**Data (D):** Resulting data as Text

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Path:** Opens a form to navigate the RAPID domain of the connected controller and sets the Task, Module and Symbol inputs.

