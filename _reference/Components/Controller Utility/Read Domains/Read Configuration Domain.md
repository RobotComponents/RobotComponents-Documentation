---
layout: post
title: Read Configuration Domain
nav_order: 1002007001
parent: Read Domains
grand_parent: Controller Utility Components
has_toc: false
---


## **Description**

[**Read Domains**]({{ '/reference/Components/Controller Utility/Read Domains/index/' | relative_url }})**:** Connects to a real or virtual ABB controller and extracts data from the configuration domain.

**Note:** This component uses the ABB PC SDK.

## **Usage**

[**Controller Utility**]({{ '/reference/Components/Controller Utility/index/' | relative_url }})**:** Use the Pick Path item in the right-click menu to open a form that navigates the configuration domain of the connected controller and sets the Domain, Type, Instance and Attribute inputs. Plug the Controller (C) output of the [Get Controller]({{ '/reference/Components/Controller Utility/Controller/Get Controller/' | relative_url }}) component into the Controller (C) input and fill the Domain (D), Type (T), Instance (I) and Attribute (A) inputs with the text path of a value in the controller's configuration database (all four need to be non-empty) to read it from a real or virtual ABB controller. The Data (D) output returns the resulting value as text.

## **Input Parameters**

[**Controller**]({{ '/reference/Parameters/Controllers/Controller/' | relative_url }}) **(C):** Controller as Controller

**Domain (D):** The domain as Text

**Type (T):** The type as Text

**Instance (I):** The instance as Text

**Attribute (A):** The attribute as Text

## **Output Parameters**

**Data (D):** Resulting data as Text

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Pick Path:** Opens a form to navigate the configuration domain of the connected controller and sets the Domain, Type, Instance and Attribute inputs.

