---
layout: post
title: Work Object
nav_order: 2002900009
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({% link _reference/Parameters/Definitions/index.md %})**:** 
Contains the data of a **Work Object**.

## **Constructors**

[**Work Object**]({% link _reference/Components/Definitions/Tool and Work Object/Work Object.md %})

## **Deconstructors**

[**Deconstruct Work Object**]({% link _reference/Components/Deconstruct/Definitions/Deconstruct Work Object.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter.

**Cast <u>from</u>** a **[Move]({% link _reference/Parameters/Actions/Instructions/Move.md %}) parameter:** Constructs a {{page.title}} parameter from a Move parameter.

### **Cast to**

**Cast <u>to</u>** a **External Axis parameter:** Cast to an External Axis parameter. Defines the External Axes that is attached to the work object. This parameter is empty when no External Axis is attached to the work object.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the plane of the work object in the world coordinate system. In case an External Axis is attached to the work object, the position and orientation are defined for external axis values set to zero.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point Parameter. Defines the point of the work object in the world coordinate system In case an External Axis is attached to the work object, the position and orientation is defined for external axis values set to zero.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.
