---
layout: post
title: External Linear Axis
nav_order: 2002900002
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of an **External Linear Axis**.

## **Constructors**

[**External Rotational Axis**]({{ '/reference/Components/Definitions/External Axes/External Linear Axis/' | relative_url }})

## **Deconstructors**

[**Deconstruct External Rotational Axis**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct External Linear Axis/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **External Axis parameter:** Constructs an {{page.title}} parameter from a generic External Axis parameter. This is only possible if the {{page.title}} parameter was constructed from an {{page.title}} parameter.

**Cast <u>from</u>** a **Mechanical Unit parameter:** Constructs an {{page.title}} parameter from a Mechanical Unit parameter. This is only possible if the {{page.title}} parameter was constructed from an External Linear Axis parameter.

### **Cast to**

**Cast <u>to</u>** a **Boolean parameter:** Cast to the Boolean parameter. Defines whether the {{page.title}} moves a robot.

**Cast <u>to</u>** a **Curve parameter:** Cast to the Curve parameter. This curves defines the movement direction of the External Linear Axis. The curve goes through the origin of the attachment plane and has a domain that is equal to the axis limit. The length of the domain is equal to the length of the curve.

**Cast <u>to</u>** a **[External Axis]({{ '/reference/Parameters/Definitions/External Axis/' | relative_url }}) parameter:** Cast to the generic External Axis parameter.

**Cast <u>to</u>** an **Interval parameter:** Cast to the Interval parameter. Defines the axis limits of the {{page.title}}.

**Cast <u>to</u>** a **Number parameter:** Cast to the Number parameter. Defines the logic number of the {{page.title}}.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the position and orientation of the attachment plane of the {{page.title}}. The plane is given for an external joint position of 0.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter. Defines the position of the attachment plane of the {{page.title}}. The position is given for an external joint position value of 0.

**Cast <u>to</u>** a **Vector parameter:** Cast to the Vector parameter. Defines the rotation axis of the {{page.title}}.

**Cast <u>to</u>** a **Mechanical Unit parameter:** Cast to the Mechanical Unit parameter. Casts the {{page.title}} itself to a Mechanical Unit parameter (an external axis is a mechanical unit).

## **Transformation methods**

Transformation methods are implemented for this parameter. It will transform all geometric properties of the {{page.title}}.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Name, Attachment Plane, Axis Plane, Axis Limits, Axis Number, Moves Robot, Base Mesh, Link Mesh, Axis Curve, Posed Meshed. When the parameter is deserialized, it is reconstructed from these values.
