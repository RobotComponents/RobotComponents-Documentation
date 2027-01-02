---
layout: post
title: External Axis
nav_order: 2002900001
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of an **External Axis**.

## **Constructors**

[**External Linear Axis**]({{ '/reference/Components/Definitions/External Axes/External Linear Axis/' | relative_url }})

[**External Rotational Axis**]({{ '/reference/Components/Definitions/External Axes/External Rotational Axis/' | relative_url }})

## **Deconstructors**

[**Deconstruct External Linear Axis**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct External Linear Axis/' | relative_url }})

[**Deconstruct External Rotational Axis**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct External Rotational Axis/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **External Linear Axis parameter:** Constructs an {{page.title}} parameter from an External Linear Axis parameter. The axis is cast to the generic External Axis parameter.

**Cast <u>from</u>** an **External Rotational Axis parameter:** Constructs an {{page.title}} parameter from an External Rotational Axis parameter. The axis is cast to the generic External Axis parameter.

**Cast <u>from</u>** a **Mechanical Unit parameter:** Constructs an {{page.title}} parameter from a Mechanical Unit parameter. This is only possible if the {{page.title}} parameter was constructed from an External Axis parameter.

**Cast <u>from</u>** a **[Work Object]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) parameter:** Constructs an {{page.title}} parameter from a Work Object parameter. The external axis attached to the work object is used (empty when no external axis is attached).

### **Cast to**

**Cast <u>to</u>** a **Boolean parameter:** Cast to the Boolean parameter. Defines whether the {{page.title}} moves a robot.

**Cast <u>to</u>** an **External Linear Axis parameter:** Cast to the External Linear Axis parameter. This is only possible if the {{page.title}} parameter was constructed from an External Linear Axis parameter.

**Cast <u>to</u>** an **External Rotational Axis parameter:** Casts to the External Rotational Axis parameter. This is only possible if the {{page.title}} parameter was constructed from an External Rotational Axis parameter.

**Cast <u>to</u>** an **Interval parameter:** Cast to the Interval parameter. Defines the axis limits of the {{page.title}}.

**Cast <u>to</u>** a **Mechanical Unit parameter:** Cast to the Mechanical Unit parameter. Casts the {{page.title}} itself to a Mechanical Unit parameter (an external axis is a mechanical unit).

**Cast <u>to</u>** a **Number parameter:** Cast to the Number parameter. Defines the logic number of the {{page.title}}.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the position and orientation of the attachment plane of the {{page.title}}. The plane is given for an external joint position of 0.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter. Defines the position of the attachment plane of the {{page.title}}. The position is given for an external joint position value of 0.

**Cast <u>to</u>** a **Vector parameter:** Cast to the Vector parameter. Defines the movement direction of the {{page.title}} in case it is an External Linear Axis. Defines the rotation axis in case it is an External Rotattional Axis.

## **Transformation methods**

Transformation methods are implemented for this parameter. It will transform all geometric properties of the {{page.title}}.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. Because the parameter is defined by an interface, it is serialized polymorphically: the full name of the concrete axis type (for example an External Linear Axis or External Rotational Axis) and its JSON data are stored together, and the parameter is reconstructed as that concrete type when it is deserialized.
