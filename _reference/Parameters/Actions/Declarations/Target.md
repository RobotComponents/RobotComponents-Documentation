---
layout: post
title: Target
nav_order: 2001001007
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({% link _reference/Parameters/Actions/index.md %})**:** 
Contains the data of a **Target** declaration. 

## **Constructors**

[**Robot Target**]({% link _reference/Components/Code Generation/Declarative Actions/Robot Target.md %})

[**Joint Target**]({% link _reference/Components/Code Generation/Declarative Actions/Joint Target.md %})

## **Deconstructors**

[**Deconstruct Robot Target**]({% link _reference/Components/Deconstruct/Actions/Deconstruct Robot Target.md %})

[**Deconstruct Joint Target**]({% link _reference/Components/Deconstruct/Actions/Deconstruct Joint Target.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Plane parameter:** Constructs a {{page.title}} parameter from a Plane parameter. This results a robot target with a position and orientation set from the given plane position and orientation. The axis configuration will be set to `0' and a default external joint position will be used.

**Cast <u>from</u>** a **Point parameter:** Constructs a {{page.title}} parameter from a Point parameter.

**Cast <u>from</u>** a **[Robot Joint Position]({% link _reference/Parameters/Actions/Declarations/Robot Joint Position.md %}) parameter:** Constructs a {{page.title}} parameter from a Robot Joint Position parameter. This results a joint target with a default external joint position.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter.

### **Cast to**

**Cast <u>to</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Cast to the generic [Action]({% link _reference/Parameters/Actions/Action.md %}) parameter.

**Cast <u>to</u>** an **[External Joint Position]({% link _reference/Parameters/Actions/Declarations/External Joint Position.md %}) parameter:** Cast to the External Joint Position parameter that is definied for this Target declaration.

**Cast <u>to</u>** a **[Joint Target]({% link _reference/Parameters/Actions/Declarations/Joint Target.md %}) parameter:** Cast to the Joint Target parameter. This is only possible if a Joint Target was used to construct the Target parameter.

**Cast <u>to</u>** a **[Robot Target]({% link _reference/Parameters/Actions/Declarations/Robot Target.md %}) parameter:** Cast to the Robot Target parameter. This is only possible if a Robot Target was used to construct the Target parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.
