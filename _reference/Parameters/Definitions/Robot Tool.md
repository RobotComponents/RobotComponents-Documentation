---
layout: post
title: Robot Tool
nav_order: 2002900007
parent: Definition Parameters
grand_parent: Parameter Components
---
## **Description**

[**Definition Parameter**]({{ '/reference/Parameters/Definitions/index/' | relative_url }})**:** 
Contains the data of a **Robot Tool**.

## **Constructors**

[**Robot Tool**]({{ '/reference/Components/Definitions/Tool and Work Object/Robot Tool/' | relative_url }})

## **Deconstructors**

[**Deconstruct Robot Tool**]({{ '/reference/Components/Deconstruct/Definitions/Deconstruct Robot Tool/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID tooldata string (the data of a tooldata variable).

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The robot tool of the move instruction is used.

**Cast <u>from</u>** a **[Override Robot Tool]({{ '/reference/Parameters/Actions/Instructions/Override Robot Tool/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from an Override Robot Tool parameter. The overridden robot tool is used.

**Cast <u>from</u>** a **[Robot]({{ '/reference/Parameters/Definitions/Robot/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot parameter. The robot tool attached to the robot is used.

### **Cast to**

**Cast <u>to</u>** a **Load Data parameter:** Cast to the Load Data parameter. Defines the Load Data (mass data) of the Robot Tool.

**Cast <u>to</u>** a **Mesh parameter:** Cast to the Mesh parameter. Defines the joined Mesh of the defined Robot Tool.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the tool center plane of the Robot Tool.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter. Defines the tool center point of the Robot Tool (the origin of the tool center plane).

**Cast <u>to</u>** a **Vector parameter:** Cast to the Vector parameter. Defines the tool orientation of the Robot Tool as the z-axis of the tool center plane (the tool approach direction).

**Cast <u>to</u>** a **[Override Robot Tool]({{ '/reference/Parameters/Actions/Instructions/Override Robot Tool/' | relative_url }}) parameter:** Cast to the Override Robot Tool parameter that uses this Robot Tool.

## **Transformation methods**

Transformation methods are implemented for this parameter. It will transform all geometric properties of the {{page.title}}.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, Mesh, Attachment Plane, Tool Plane, Robot Hold, Load Data. When the parameter is deserialized, it is reconstructed from these values.
