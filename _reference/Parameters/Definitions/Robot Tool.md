---
layout: post
title: Robot Tool
nav_order: 2002900007
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({% link _reference/Parameters/Definitions/index.md %})**:** 
Contains the data of a **Robot Tool**.

## **Constructors**

[**Robot Tool**]({% link _reference/Components/Definitions/Tool and Work Object/Robot Tool.md %})

## **Deconstructors**

[**Deconstruct Robot Tool**]({% link _reference/Components/Deconstruct/Definitions/Deconstruct Robot Tool.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter.

**Cast <u>from</u>** a **[Move]({% link _reference/Parameters/Actions/Instructions/Move.md %}) parameter:** Constructs a {{page.title}} parameter from a Move parameter.

**Cast <u>from</u>** a **[Override Robot Tool]({% link _reference/Parameters/Actions/Instructions/Override Robot Tool.md %}) parameter:** Constructs a {{page.title}} parameter from a Override Robot Tool parameter.

**Cast <u>from</u>** a **[Robot]({% link _reference/Parameters/Definitions/Robot.md %}) parameter:** Constructs a {{page.title}} parameter from a Robot parameter.

### **Cast to**

**Cast <u>to</u>** a **Load Data parameter:** Cast to the Load Data parameter.

**Cast <u>to</u>** a **Mesh parameter:** Cast to the Mesh parameter. Defines the joined Mesh of the defined Robot Tool.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the tool center plane of the Robot Tool.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter.

**Cast <u>to</u>** a **Vector parameter:** Cast to the Vector parameter.

**Cast <u>to</u>** a **[Override Robot Tool]({% link _reference/Parameters/Actions/Instructions/Override Robot Tool.md %}) parameter:** Cast to the Override Robot Tool parameter.

## **Transformation methods**

Transformation methods are implemented for this parameter. It will transform all geometric properties of the {{page.title}}.

## **Morphing methods**

This parameter does not support morphing methods.
