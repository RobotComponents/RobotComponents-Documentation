---
layout: post
title: Robot Joint Position
nav_order: 2001001004
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Robot Joint Position** declaration. 

## **Constructors**

[**Robot Joint Position**]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Joint Position/' | relative_url }})

## **Deconstructors**

[**Deconstruct Robot Joint Position**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Robot Joint Position/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Text parameter:** Constructs an {{page.title}} parameter from a text. The user can define the six axis values as a text to construct a {{page.title}} parameter. The axis values has to be separated by a comma. For example, the text `10, 25, 10.9, -45, 25, -24.9` will be casted to a {{page.title}} parameter with the first axis value set to `10`, the second axis value set to `25` and so forth. If less then six axis values are defined the missing axis values will be set to `0`.

**Cast <u>from</u>** a **[Joint Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Joint Target parameter. The robot joint position of the joint target is used.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **[Joint Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) parameter:** Cast to the Joint Target parameter that contains this Robot Joint Position.

**Cast <u>to</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Cast to the Target parameter that contains this Robot Joint Position.

**Cast <u>to</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Cast to the Move parameter that uses this Robot Joint Position as target.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, Axis value 1, Axis value 2, Axis value 3, Axis value 4, Axis value 5, Axis value 6. When the parameter is deserialized, it is reconstructed from these values.
