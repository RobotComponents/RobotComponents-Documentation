---
layout: post
title: Load Data
nav_order: 2002900004
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of a **Load Data**.

## **Constructors**

[**Load Data**]({{ '/reference/Components/Definitions/Tool and Work Object/Load Data/' | relative_url }})

## **Deconstructors**

[**Deconstruct Load Data**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Load Data/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID loaddata string (the data of a loaddata variable).

**Cast <u>from</u>** a **[Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot Tool parameter. The load data of the robot tool is used.

### **Cast to**

**Cast <u>to</u>** a **Number parameter:** Cast to the Number parameter. Defines the mass of the load in kg.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter. Defines the center of gravity of the load.

**Cast <u>to</u>** a **Vector parameter:** Cast to the Vector parameter. Defines the inertial moments of the load.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, Mass, Center of Gravity, Axes of Moment, Inertial Moments. When the parameter is deserialized, it is reconstructed from these values.
