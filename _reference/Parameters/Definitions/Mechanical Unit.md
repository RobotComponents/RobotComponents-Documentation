---
layout: post
title: Mechanical Unit
nav_order: 2002900005
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of a **Mechanical Unit**.

## **Constructors**

[**Robot**]({{ '/reference/Components/Definitions/Robots/Robot/' | relative_url }})

[**External Linear Axis**]({{ '/reference/Components/Definitions/External Axes/External Linear Axis/' | relative_url }})

[**External Rotational Axis**]({{ '/reference/Components/Definitions/External Axes/External Rotational Axis/' | relative_url }})

## **Deconstructors**

[**Deconstruct Robot**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot/' | relative_url }})

[**Deconstruct External Linear Axis**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct External Linear Axis/' | relative_url }})

[**Deconstruct External Rotational Axis**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct External Rotational Axis/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **External Linear Axis parameter:** Constructs an {{page.title}} parameter from an External Linear Axis parameter. The axis itself is used as the mechanical unit (an external axis is a mechanical unit).

**Cast <u>from</u>** an **External Rotational Axis parameter:** Constructs an {{page.title}} parameter from an External Rotational Axis parameter. The axis itself is used as the mechanical unit (an external axis is a mechanical unit).

**Cast <u>from</u>** a **Robot parameter:** Constructs an {{page.title}} parameter from a Robot parameter. The robot itself is used as the mechanical unit (a robot is a mechanical unit).

**Cast <u>from</u>** a **[External Axis]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from an External Axis parameter. The axis itself is used as the mechanical unit.

### **Cast to**

**Cast <u>to</u>** a **[External Axis]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) parameter:** Cast to the External Axis parameter. Casts the mechanical unit itself to an External Axis parameter. This is only possible if the mechanical unit is an external axis.

**Cast <u>to</u>** an **External Linear Axis parameter:** Cast to the External Linear Axis parameter. This is only possible if the {{page.title}} parameter was constructed from an External Linear Axis parameter.

**Cast <u>to</u>** an **External Rotational Axis parameter:** Casts to the External Rotational Axis parameter. This is only possible if the {{page.title}} parameter was constructed from an External Rotational Axis parameter.

**Cast <u>to</u>** a **Robot parameter:** Cast to the Robot parameter. This is only possible if the {{page.title}} parameter was constructed from a Robot parameter.

## **Transformation methods**

Transformation methods are implemented for this parameter.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. Because the parameter is defined by an interface, it is serialized polymorphically: the full name of the concrete mechanical unit type (for example a Robot or an External Axis) and its JSON data are stored together, and the parameter is reconstructed as that concrete type when it is deserialized.
