---
layout: default
title: External Joint Position
nav_order: 2
parent: Action Parameters
grand_parent: Parameter Components
---

# **{{page.title}}**

## **Description**

[**Action Parameter**]({{ site.baseurl }}{% link docs/Parameters/Actions/index.md %})**:** 
Contains the data of a **External Joint Position** declaration. 

## **Constructors**

[**External Joint Position**]({{ site.baseurl }}{% link docs/Code Generation/Declarative Actions/External Joint Position.md %})

## **Deconstructors**

[**Deconstruct External Joint Position**]({{ site.baseurl }}{% link docs/Deconstruct/Actions/Deconstruct External Joint Position.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ site.baseurl }}{% link docs/Parameters/Actions/Action.md %}) parameter:** Constructs an {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from an {{page.title}} parameter.

**Cast <u>from</u>** a **Number parameter:** Constructs an {{page.title}} parameter from a number value. This number value will be used as the first external axis value. The other external axis values inside the {{page.title}} parameter will be set to `9E9` (undefined / not connected).

**Cast <u>from</u>** a **Text parameter:** Constructs an {{page.title}} parameter from a text. The user can define up to six external axis values as a text to construct an {{page.title}} parameter. For example, the text `1000, 500` will be casted to an {{page.title}} parameter with the first external axis value set to `1000` and the second external axis value set to `500`. All other external axis values inside this {{page.title}} parameter will be set to `9E9` (undefined / not connected).

**Cast <u>from</u>** a **[Joint Target]({{ site.baseurl }}{% link docs/Parameters/Actions/Joint Target.md %}) parameter:** Constructs a {{page.title}} parameter from a Joint Target parameter.

**Cast <u>from</u>** a **[Robot Target]({{ site.baseurl }}{% link docs/Parameters/Actions/Robot Target.md %}) parameter:** Constructs a {{page.title}} parameter from a Robot Target parameter.

**Cast <u>from</u>** a **[Target]({{ site.baseurl }}{% link docs/Parameters/Actions/Target.md %}) parameter:** Constructs a {{page.title}} parameter from a Target parameter.

**Cast <u>from</u>** a **[Move]({{ site.baseurl }}{% link docs/Parameters/Actions/Move.md %}) parameter:** Constructs a {{page.title}} parameter from a Move parameter.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ site.baseurl }}{% link docs/Parameters/Actions/Action.md %}) parameter:** Cast to the generic [Action]({{ site.baseurl }}{% link docs/Parameters/Actions/Action.md %}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.
