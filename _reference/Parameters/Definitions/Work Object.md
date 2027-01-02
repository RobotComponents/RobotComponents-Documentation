---
layout: post
title: Work Object
nav_order: 2002900009
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of a **Work Object**.

## **Constructors**

[**Work Object**]({{ '/reference/Components/Definitions/Tool and Work Object/Work Object/' | relative_url }})

## **Deconstructors**

[**Deconstruct Work Object**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Work Object/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID wobjdata string (the data of a wobjdata variable).

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The work object of the move instruction is used.

### **Cast to**

**Cast <u>to</u>** a **External Axis parameter:** Cast to an External Axis parameter. Defines the External Axes that is attached to the work object. This parameter is empty when no External Axis is attached to the work object.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the plane of the work object in the world coordinate system. In case an External Axis is attached to the work object, the position and orientation are defined for external axis values set to zero.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point Parameter. Defines the point of the work object in the world coordinate system In case an External Axis is attached to the work object, the position and orientation is defined for external axis values set to zero.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, User Frame, Object Frame, External Axis, Robot Hold. When the parameter is deserialized, it is reconstructed from these values.
