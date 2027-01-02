---
layout: post
title: Robot Target
nav_order: 2001001005
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Robot Target** declaration. 

## **Constructors**

[**Robot Target**]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }})

## **Deconstructors**

[**Deconstruct Robot Target**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Robot Target/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Plane parameter:** Constructs a {{page.title}} parameter from a Plane parameter. This results a robot target with a position and orientation set from the given plane position and orientation. The axis configuration will be set to `0' and a default external joint position will be used.

**Cast <u>from</u>** a **Point parameter:** Constructs a {{page.title}} parameter from a Point parameter. This results in a robot target at the given point with the world XY-plane orientation. The axis configuration is set to 0 and a default external joint position is used.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID robtarget string (the data of a robtarget variable).

**Cast <u>from</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Target parameter. This is only possible if the created Target parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The robot target of the move instruction is used.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **Configuration Data parameter:** Cast to the Configuration Data parameter that is defined for this Robot Target.

**Cast <u>to</u>** an **[External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) parameter:** Cast to the External Joint Position parameter that is defined for this Robot Target declaration.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. This plane defines the target plane in the work object coordinate system.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter. This point defines the coordinates of the target position in the work object coordinate system.

**Cast <u>to</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Cast to the generic [Target]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Cast to the Move parameter that uses this Robot Target as target.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, Plane, Configuration Data, External Joint Position. When the parameter is deserialized, it is reconstructed from these values.
