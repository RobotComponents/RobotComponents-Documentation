---
layout: post
title: Set Linear Configuration Control
nav_order: 2001003010
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of an **Set Linear Configuration Control** instruction. 

## **Constructors**

[**Set Linear Configuration Control**]({{ '/reference/Components/Code Generation/Instructive Actions/Set Linear Configuration Control/' | relative_url }})

## **Deconstructors**

This parameter has no deconstructors.

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Boolean parameter:** Constructs a {{page.title}} parameter from a primitive Boolean parameter. The boolean defines whether the Linear Configuration Control is active.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **Boolean parameter:** Cast to the primitive Boolean parameter. The boolean defines whether the Linear Configuration Control is active.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Is Active. When the parameter is deserialized, it is reconstructed from these values.
