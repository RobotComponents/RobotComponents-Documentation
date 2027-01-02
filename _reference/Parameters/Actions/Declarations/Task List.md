---
layout: post
title: Task List
nav_order: 2001001008
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **{{page.title}}** declaration. 

## **Constructors**

[**Task List**]({{ '/reference/Components/Multi Move/Task List/' | relative_url }})

## **Deconstructors**

This parameter has no deconstructors.

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID string containing the task names.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, Task Names. When the parameter is deserialized, it is reconstructed from these values.
