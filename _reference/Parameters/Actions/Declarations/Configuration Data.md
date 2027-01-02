---
layout: post
title: Configuration Data
nav_order: 2001001001
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Configuration Data** declaration.

## **Constructors**

[**Configuration Data**]({{ '/reference/Components/Code Generation/Declarative Actions/Configuration Data/' | relative_url }})

## **Deconstructors**

[**Deconstruct Configuration Data**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Configuration Data/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Integer parameter:** Constructs a {{page.title}} parameter from an Integer parameter. The integer value is used as the robot configuration value (CFX); CF1, CF4 and CF6 are set to 0.

**Cast <u>from</u>** a **Number parameter:** Constructs a {{page.title}} parameter from a Number parameter. The number value is used as the robot configuration value (CFX, rounded to an integer); CF1, CF4 and CF6 are set to 0.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID confdata string (the data of a confdata variable, for example `[1, 0, 0, [4]]`).

**Cast <u>from</u>** a **[Robot Target]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot Target parameter. The configuration data (CF1, CF4, CF6 and CFX) of the robot target is used.

### **Cast to**

**Cast <u>to</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **Integer parameter:** Cast to the Integer parameter. Defines the robot configuration value (cfx) of the Configuration Data.

**Cast <u>to</u>** a **Number parameter:** Cast to the Number parameter. Defines the robot configuration value (cfx) of the Configuration Data.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, cf1, cf4, cf6, cfx. When the parameter is deserialized, it is reconstructed from these values.
