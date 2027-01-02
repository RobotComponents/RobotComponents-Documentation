---
layout: post
title: Pulse Digital Output
nav_order: 2001003006
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Pulse Digital Output** instruction.

## **Constructors**

[**Pulse Digital Output**]({{ '/reference/Components/Code Generation/Instructive Actions/Pulse Digital Output/' | relative_url }})

## **Deconstructors**

This parameter has no deconstructors.

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

### **Cast to**

**Cast <u>to</u>** a **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **Boolean parameter:** Cast to the Boolean parameter. Defines whether the digital output is pulsed high (true) or low (false).

**Cast <u>to</u>** a **Number parameter:** Cast to the Number parameter. Defines the pulse length (duration) of the digital output in seconds.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: High, Length, Name. When the parameter is deserialized, it is reconstructed from these values.
