---
layout: post
title: Action
nav_order: 2001900002
parent: Action Parameters
grand_parent: Parameter Components
---
## **Description**

[**Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of any [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}). 

## **Constructors**

Actions can be constructed by using [Code Generation]({{ '/reference/Components/Code Generation/index/' | relative_url }}) and [Multi Move]({{ '/reference/Components/Multi Move/index/' | relative_url }}) components.

## **Deconstructors**

Actions can be deconstructed by using [Deconstruct]({{ '/reference/Components/Deconstruct/index/' | relative_url }}) components.

## **Casting methods**
### **Cast from**

**Cast <u>from</u>** a **Geometry Group parameter:** Constructs a {{page.title}} parameter from a Geometry Group parameter. This is only possible if the objects within the Geometry Group parameter are Action types.

### **Cast to**

This parameter has no cast to methods.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. Because the parameter is defined by an interface, it is serialized polymorphically: the full name of the concrete action type (for example a Move instruction or a Speed Data declaration) and its JSON data are stored together, and the parameter is reconstructed as that concrete type when it is deserialized.
