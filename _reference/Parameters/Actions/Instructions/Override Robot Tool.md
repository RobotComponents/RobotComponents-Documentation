---
layout: post
title: Override Robot Tool
nav_order: 2001003004
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Override Robot Tool** instruction.

## **Constructors**

[**Override Robot Tool**]({{ '/reference/Components/Code Generation/Instructive Actions/Override Robot Tool/' | relative_url }})

## **Deconstructors**

This parameter has no deconstructors.

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from an {{page.title}} parameter.

**Cast <u>from</u>** a **[Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot Tool parameter. The robot tool is used as the overridden tool for the instruction.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **[Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) parameter:** Cast to the Robot Tool parameter that is defined for this Override Robot Tool instruction.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Robot Tool. When the parameter is deserialized, it is reconstructed from these values.
