---
layout: post
title: Joint Target
nav_order: 2001001003
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({% link _reference/Parameters/Actions/index.md %})**:** 
Contains the data of a **Joint Target** declaration. 

## **Constructors**

[**Joint Target**]({% link _reference/Components/Code Generation/Declarative Actions/Joint Target.md %})

## **Deconstructors**

[**Deconstruct Joint Target**]({% link _reference/Components/Deconstruct/Actions/Deconstruct Joint Target.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Robot Joint Position]({% link _reference/Parameters/Actions/Declarations/Robot Joint Position.md %}) parameter:** Constructs a {{page.title}} parameter from a Robot Joint Position parameter. This results a joint target with a default external joint position.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter.

**Cast <u>from</u>** a **[Target]({% link _reference/Parameters/Actions/Declarations/Target.md %}) parameter:** Constructs a {{page.title}} parameter from a generic Target parameter. This is only possible if the created Target parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Move]({% link _reference/Parameters/Actions/Instructions/Move.md %}) parameter:** Constructs a {{page.title}} parameter from a Move parameter.

### **Cast to**

**Cast <u>to</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Cast to the generic [Action]({% link _reference/Parameters/Actions/Action.md %}) parameter.

**Cast <u>to</u>** an **[External Joint Position]({% link _reference/Parameters/Actions/Declarations/External Joint Position.md %}) parameter:** Cast to the External Joint Position parameter that is definied for this Joint Target declaration.

**Cast <u>to</u>** a **[Robot Joint Position]({% link _reference/Parameters/Actions/Declarations/Robot Joint Position.md %}) parameter:** Cast to the Robot Joint Position parameter that is definied for this Joint Target declaration.

**Cast <u>to</u>** a **[Target]({% link _reference/Parameters/Actions/Declarations/Target.md %}) parameter:** Cast to the generic [Target]({% link _reference/Parameters/Actions/Action.md %}) parameter.

**Cast <u>to</u>** a **[Move]({% link _reference/Parameters/Actions/Instructions/Move.md %}) parameter:** Cast to the Move parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.
