---
layout: post
title: Wait for Time
nav_order: 2001003017
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Wait for Time** instruction.

## **Constructors**

[**Wait for Time**]({{ '/reference/Components/Code Generation/Instructive Actions/Wait for Time/' | relative_url }})

## **Deconstructors**

This parameter has no deconstructors.

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Number parameter:** Constructs a {{page.title}} parameter from a primitive Number parameter. The number is used as the wait time (duration) in seconds.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **Boolean parameter:** Cast to the Boolean parameter. Defines whether the robot waits in position before continuing with the next instruction (true) or not (false).

**Cast <u>to</u>** a **Number parameter:** Cast to the primitive Number parameter. Defines the wait time (duration) in seconds.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Duration, In Position. When the parameter is deserialized, it is reconstructed from these values.
