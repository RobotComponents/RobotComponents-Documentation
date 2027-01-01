---
layout: post
title: Robot Target
nav_order: 2001001005
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({% link _reference/Parameters/Actions/index.md %})**:** 
Contains the data of a **Robot Target** declaration. 

## **Constructors**

[**Robot Target**]({% link _reference/Components/Code Generation/Declarative Actions/Robot Target.md %})

## **Deconstructors**

[**Deconstruct Robot Target**]({% link _reference/Components/Deconstruct/Actions/Deconstruct Robot Target.md %})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Plane parameter:** Constructs a {{page.title}} parameter from a Plane parameter. This results a robot target with a position and orientation set from the given plane position and orientation. The axis configuration will be set to `0' and a default external joint position will be used.

**Cast <u>from</u>** a **Point parameter:** Constructs a {{page.title}} parameter from a Point parameter.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter.

**Cast <u>from</u>** a **[Target]({% link _reference/Parameters/Actions/Declarations/Target.md %}) parameter:** Constructs a {{page.title}} parameter from a generic Target parameter. This is only possible if the created Target parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Move]({% link _reference/Parameters/Actions/Instructions/Move.md %}) parameter:** Constructs a {{page.title}} parameter from a Move parameter.

### **Cast to**

**Cast <u>to</u>** an **[Action]({% link _reference/Parameters/Actions/Action.md %}) parameter:** Cast to the generic [Action]({% link _reference/Parameters/Actions/Action.md %}) parameter.

**Cast <u>to</u>** a **Configuration Data parameter:** Cast to the Configuration Data parameter.

**Cast <u>to</u>** an **[External Joint Position]({% link _reference/Parameters/Actions/Declarations/External Joint Position.md %}) parameter:** Cast to the External Joint Position parameter that is definied for this Robot Target declaration.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. This plane defines the target plane in the work object coordinate system.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter. This is point defines the coordinates of the target position in the work object coordinate system.

**Cast <u>to</u>** a **[Target]({% link _reference/Parameters/Actions/Declarations/Target.md %}) parameter:** Cast to the generic [Target]({% link _reference/Parameters/Actions/Action.md %}) parameter.

**Cast <u>to</u>** a **[Move]({% link _reference/Parameters/Actions/Instructions/Move.md %}) parameter:** Cast to the Move parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.
