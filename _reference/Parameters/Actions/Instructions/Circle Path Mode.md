---
layout: post
title: Circle Path Mode
nav_order: 2001003002
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Circle Path Mode** instruction.

## **Constructors**

[**Circle Path Mode**]({{ '/reference/Components/Code Generation/Instructive Actions/Circle Path Mode/' | relative_url }})

## **Deconstructors**

This parameter has no deconstructors.

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Integer parameter:** Constructs a {{page.title}} parameter from an Integer parameter. The integer value is used as the circle path mode value (0 to 5).

### **Cast to**

**Cast <u>to</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Mode. When the parameter is deserialized, it is reconstructed from these values.
