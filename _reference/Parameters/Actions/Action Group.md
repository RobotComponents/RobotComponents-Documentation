---
layout: post
title: Action Group
nav_order: 2001900001
parent: Action Parameters
grand_parent: Parameter Components
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of any [Action Group]({{ '/reference/Parameters/Actions/Action Group/' | relative_url }}). 

## **Constructors**

[**Group Actions**]({{ '/reference/Components/Utility/Actions/Group Actions/' | relative_url }})

## **Deconstructors**

[**Ungroup Actions**]({{ '/reference/Components/Utility/Actions/Ungroup Actions/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Geometry Group parameter:** Constructs a {{page.title}} parameter from a Geometry Group parameter. This is only possible if the objects within the Geometry Group parameter are Action types.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Name, Actions. When the parameter is deserialized, it is reconstructed from these values.
