---
layout: post
title: Joint Target
nav_order: 2001001003
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Joint Target** declaration. 

## **Constructors**

[**Joint Target**]({{ '/reference/Components/Code Generation/Declarative Actions/Joint Target/' | relative_url }})

## **Deconstructors**

[**Deconstruct Joint Target**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Joint Target/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot Joint Position parameter. This results a joint target with a default external joint position.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID robjoint string (the data of a robjoint variable).

**Cast <u>from</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Target parameter. This is only possible if the created Target parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The joint target of the move instruction is used.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** an **[External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) parameter:** Cast to the External Joint Position parameter that is defined for this Joint Target declaration.

**Cast <u>to</u>** a **[Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) parameter:** Cast to the Robot Joint Position parameter that is defined for this Joint Target declaration.

**Cast <u>to</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Cast to the generic [Target]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Cast to the Move parameter that uses this Joint Target as target.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, Robot Joint Position, External Joint Position. When the parameter is deserialized, it is reconstructed from these values.
