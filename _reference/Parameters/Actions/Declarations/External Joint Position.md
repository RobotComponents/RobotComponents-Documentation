---
layout: post
title: External Joint Position
nav_order: 2001001002
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **External Joint Position** declaration. 

## **Constructors**

[**External Joint Position**]({{ '/reference/Components/Code Generation/Declarative Actions/External Joint Position/' | relative_url }})

## **Deconstructors**

[**Deconstruct External Joint Position**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct External Joint Position/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs an {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from an {{page.title}} parameter.

**Cast <u>from</u>** a **Number parameter:** Constructs an {{page.title}} parameter from a number value. This number value will be used as the first external axis value. The other external axis values inside the {{page.title}} parameter will be set to `9E9` (undefined / not connected).

**Cast <u>from</u>** a **Text parameter:** Constructs an {{page.title}} parameter from a text. The user can define up to six external axis values as a text to construct an {{page.title}} parameter. For example, the text `1000, 500` will be casted to an {{page.title}} parameter with the first external axis value set to `1000` and the second external axis value set to `500`. All other external axis values inside this {{page.title}} parameter will be set to `9E9` (undefined / not connected).

**Cast <u>from</u>** a **[Joint Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Joint Target parameter. The external joint position of the joint target is used.

**Cast <u>from</u>** a **[Robot Target]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot Target parameter. The external joint position of the robot target is used.

**Cast <u>from</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Target parameter. The external joint position of the target is used. This is only possible if the Target parameter was constructed from a Joint Target or Robot Target parameter.

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The external joint position of the move instruction's target is used.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, Value 1, Value 2, Value 3, Value 4, Value 5, Value 6. When the parameter is deserialized, it is reconstructed from these values.
