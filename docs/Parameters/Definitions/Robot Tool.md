---
layout: default
title: Robot Tool
nav_order: 6
parent: Definition Parameters
grand_parent: Parameter Components
---

# **{{page.title}}**

## **Description**

[**Definition Parameter**]({{ site.baseurl }}{% link docs/Parameters/Definitions/index.md %})**:** 
Contains the data of a **Robot Tool**.

## **Constructors**

[**Robot Tool**]({{ site.baseurl }}{% link docs/Definitions/Tool and Work Object/Robot Tool.md %})

## **Deconstructors**

[**Deconstruct Robot Tool**]({{ site.baseurl }}{% link docs/Deconstruct/Definitions/Deconstruct Robot Tool.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter.

**Cast <u>from</u>** a **[Move]({{ site.baseurl }}{% link docs/Parameters/Actions/Move.md %}) parameter:** Constructs a {{page.title}} parameter from a Move parameter.

**Cast <u>from</u>** a **[Override Robot Tool]({{ site.baseurl }}{% link docs/Parameters/Actions/Override Robot Tool.md %}) parameter:** Constructs a {{page.title}} parameter from a Override Robot Tool parameter.

**Cast <u>from</u>** a **[Robot]({{ site.baseurl }}{% link docs/Parameters/Definitions/Robot.md %}) parameter:** Constructs a {{page.title}} parameter from a Robot parameter.

### **Cast to**

**Cast <u>to</u>** a **Load Data parameter:** Cast to the Load Data parameter.

**Cast <u>to</u>** a **Mesh parameter:** Cast to the Mesh parameter. Defines the joined Mesh of the defined Robot Tool.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the tool center plane of the Robot Tool.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter.

**Cast <u>to</u>** a **Vector parameter:** Cast to the Vector parameter.

**Cast <u>to</u>** a **[Override Robot Tool]({{ site.baseurl }}{% link docs/Parameters/Actions/Override Robot Tool.md %}) parameter:** Cast to the Override Robot Tool parameter.

## **Transformation methods**

Transformation methods are implemented for this parameter. It will transform all geometric properties of the {{page.title}}.

## **Morphing methods**

This parameter does not support morphing methods.
