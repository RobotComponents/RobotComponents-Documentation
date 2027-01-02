---
layout: post
title: Path Acceleration Limitation
nav_order: 2001003005
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Path Acceleration Limitation** instruction.

## **Constructors**

[**Path Acceleration Limitation**]({{ '/reference/Components/Code Generation/Instructive Actions/Path Acceleration Limitation/' | relative_url }})

## **Deconstructors**

[**Deconstruct Path Acceleration Limitation**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Path Acceleration Limitation/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

### **Cast to**

**Cast <u>to</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Acceleration Limitation, Acceleration Max, Deceleration Limitation, Deceleration Max. When the parameter is deserialized, it is reconstructed from these values.
