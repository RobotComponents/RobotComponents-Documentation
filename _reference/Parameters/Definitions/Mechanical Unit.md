---
layout: post
title: Mechanical Unit
nav_order: 2002900005
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({% link _reference/Parameters/Definitions/index.md %})**:** 
Contains the data of a **Mechanical Unit**.

## **Constructors**

[**Robot**]({% link _reference/Components/Definitions/Robots/Robot.md %})

[**External Linear Axis**]({% link _reference/Components/Definitions/External Axes/External Linear Axis.md %})

[**External Rotational Axis**]({% link _reference/Components/Definitions/External Axes/External Rotational Axis.md %})

## **Deconstructors**

[**Deconstruct Robot**]({% link _reference/Components/Deconstruct/Definitions/Deconstruct Robot.md %})

[**Deconstruct External Linear Axis**]({% link _reference/Components/Deconstruct/Definitions/Deconstruct External Linear Axis.md %})

[**Deconstruct External Rotational Axis**]({% link _reference/Components/Deconstruct/Definitions/Deconstruct External Rotational Axis.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **External Linear Axis parameter:** Constructs an {{page.title}} parameter from an External Linear Axis parameter.

**Cast <u>from</u>** an **External Rotational Axis parameter:** Constructs an {{page.title}} parameter from an External Rotational Axis parameter.

**Cast <u>from</u>** a **Robot parameter:** Constructs an {{page.title}} parameter from a Robot parameter.

**Cast <u>from</u>** a **[External Axis]({% link _reference/Parameters/Definitions/External Axis.md %}) parameter:** Constructs a {{page.title}} parameter from a External Axis parameter.

### **Cast to**

**Cast <u>to</u>** a **[External Axis]({% link _reference/Parameters/Definitions/External Axis.md %}) parameter:** Cast to the External Axis parameter.

**Cast <u>to</u>** an **External Linear Axis parameter:** Cast to the External Linear Axis parameter. This is only possible if the {{page.title}} parameter was constructed from an External Linear Axis parameter.

**Cast <u>to</u>** an **External Rotational Axis parameter:** Casts to the External Rotational Axis parameter. This is only possible if the {{page.title}} parameter was constructed from an External Rotational Axis parameter.

**Cast <u>to</u>** a **Robot parameter:** Cast to the Robot parameter. This is only possible if the {{page.title}} parameter was constructed from a Robot parameter.

## **Transformation methods**

Transformation methods are implemented for this parameter.

## **Morphing methods**

This parameter does not support morphing methods.
