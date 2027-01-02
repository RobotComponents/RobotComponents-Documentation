---
layout: post
title: Set Digital Output
nav_order: 2001003008
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of an **Set Digital Output** instruction. 

## **Constructors**

[**Set Digital Output**]({{ '/reference/Components/Code Generation/Instructive Actions/Set Digital Output/' | relative_url }})

## **Deconstructors**

This parameter has no deconstructors.

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The digital output of the move instruction is used.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **Boolean parameter:** Cast to the primitive Boolean parameter. The boolean defines the state of the Set Digital Output parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Delay, Sync, Name, Value. When the parameter is deserialized, it is reconstructed from these values.
