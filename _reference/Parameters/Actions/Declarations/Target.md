---
layout: post
title: Target
nav_order: 2001001007
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Target** declaration. 

## **Constructors**

[**Robot Target**]({{ '/reference/Components/Code Generation/Declarative Actions/Robot Target/' | relative_url }})

[**Joint Target**]({{ '/reference/Components/Code Generation/Declarative Actions/Joint Target/' | relative_url }})

## **Deconstructors**

[**Deconstruct Robot Target**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Robot Target/' | relative_url }})

[**Deconstruct Joint Target**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Joint Target/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **Plane parameter:** Constructs a {{page.title}} parameter from a Plane parameter. This results a robot target with a position and orientation set from the given plane position and orientation. The axis configuration will be set to `0' and a default external joint position will be used.

**Cast <u>from</u>** a **Point parameter:** Constructs a {{page.title}} parameter from a Point parameter. This results in a robot target at the given point with the world XY-plane orientation. The axis configuration is set to 0 and a default external joint position is used.

**Cast <u>from</u>** a **[Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot Joint Position parameter. This results a joint target with a default external joint position.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID target string (the data of a robtarget or robjoint variable).

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** an **[External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) parameter:** Cast to the External Joint Position parameter that is defined for this Target declaration.

**Cast <u>to</u>** a **[Joint Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) parameter:** Cast to the Joint Target parameter. This is only possible if a Joint Target was used to construct the Target parameter.

**Cast <u>to</u>** a **[Robot Target]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) parameter:** Cast to the Robot Target parameter. This is only possible if a Robot Target was used to construct the Target parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. Because the parameter is defined by an interface, it is serialized polymorphically: the full name of the concrete target type (for example a Joint Target or Robot Target) and its JSON data are stored together, and the parameter is reconstructed as that concrete type when it is deserialized.
