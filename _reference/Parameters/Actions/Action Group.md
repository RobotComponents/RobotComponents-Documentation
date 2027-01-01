---
layout: post
title: Action Group
nav_order: 2001900001
parent: Action Parameters
grand_parent: Parameter Components
---
## **Description**

[**Action Parameter**]({% link _reference/Parameters/Actions/index.md %})**:** 
Contains the data of any [Action Group]({% link _reference/Parameters/Actions/Action Group.md %}). 

## **Constructors**

[**Group Actions**]({% link _reference/Components/Utility/Actions/Group Actions.md %})

## **Deconstructors**

[**Ungroup Actions**]({% link _reference/Components/Utility/Actions/Ungroup Actions.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Geometry Group parameter:** Constructs a {{page.title}} parameter from a Geometry Group parameter. This is only possible if the objects within the Geometry Group parameter are Action types.

### **Cast to**

**Cast <u>to</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Cast to the generic [Action]({% link _reference/Parameters/Actions/Action.md %}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.
