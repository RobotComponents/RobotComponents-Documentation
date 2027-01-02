---
layout: post
title: Move
nav_order: 2001003003
parent: Instructions
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Move** instruction.

## **Constructors**

[**Move**]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }})

## **Deconstructors**

[**Deconstruct Movement**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Move/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** a **[Joint Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) parameter:** Construct a {{page.title}} parameter from a Joint Target parameter. This results a Move instruction with the default work object `wobj0`, the default zonedata value `z0` and the slowest predefined speeddata value `v5`. An empty robot tool and empty digital output will be set, and as movement type a `MoveAbsJ` instruction will be set. This casting method is typically used to directly use a Target parameter as input for the Move parameter of the Inverse Kinematics component.

**Cast <u>from</u>** a **Plane parameter:** Constructs a {{page.title}} parameter from a Plane parameter. This results a Move instruction with a robot target position and orientation set from the given plane position and orientation. The axis configuration will be set to `0` and a default external joint position will be used. The default work object `wobj0`, the default zonedata value `z0` and the slowest predefined speeddata value `v5` will be used. An empty robot tool and empty digital output will be set, and as movement type a `MoveAbsJ` instruction will be used. This casting method is typically used to directly use a Plane parameter as input for the Move parameter of the Inverse Kinematics component.

**Cast <u>from</u>** a **[Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Robot Joint Position parameter. This results a joint target with a default external joint position. This results a Move instruction with a joint target set with the given robot joint position and a default external joint position. The default work object `wobj0`, the default zonedata value `z0` and the slowest predefined speeddata value `v5` will be used. An empty robot tool and empty digital output will be set, and as movement type a `MoveAbsJ` instruction will be used. This casting method is typically used to directly use a Plane parameter as input for the Move parameter of the Inverse Kinematics component.

**Cast <u>from</u>** a **[Robot Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) parameter:** Construct a {{page.title}} parameter from a Robot Target parameter. This results a Move instruction with the default work object `wobj0`, the default zonedata value `z0` and the slowest predefined speeddata value `v5`. An empty robot tool and empty digital output will be set, and as movement type a `MoveAbsJ` instruction will be set. This casting method is typically used to directly use a Target parameter as input for the Move parameter of the Inverse Kinematics component.

**Cast <u>from</u>** a **Text parameter:** Constructs a {{page.title}} parameter from a Text parameter. The text is parsed as a RAPID movement instruction string.

**Cast <u>from</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Construct a {{page.title}} parameter from a Target parameter. This results a Move instruction with the default work object `wobj0`, the default zonedata value `z0` and the slowest predefined speeddata value `v5`. An empty robot tool and empty digital output will be set, and as movement type a `MoveAbsJ` instruction will be set. This casting method is typically used to directly use a Target parameter as input for the Move parameter of the Inverse Kinematics component.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

**Cast <u>to</u>** a **[External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) parameter:** Cast to the External Joint Position parameter that is defined for the Target of this move instruction.

**Cast <u>to</u>** a **[Joint Target]({{ '/reference/Parameters/Actions/Declarations/Joint Target/' | relative_url }}) parameter:** Cast to the Joint Target parameter that is defined for this move instruction. This is only possible if a Joint Target was used to construct the Move parameter.

**Cast <u>to</u>** a **Plane parameter:** Cast to the Plane parameter. Defines the target plane in the world coordinate system. In case an External Axis is attached to the work object, the position and orientation  are defined for external axis values set to zero.

**Cast <u>to</u>** a **Point parameter:** Cast to the Point parameter. Defines the position of the target plane in the world coordinate system. In case an External Axis is attached to the work object, the position is defined for external axis values set to zero.

**Cast <u>to</u>** a **[Robot Target]({{ '/reference/Parameters/Actions/Declarations/Robot Target/' | relative_url }}) parameter:** Cast to the Robot Target parameter that is defined for this move instruction. This is only possible if a Robot Target was used to construct the Move parameter.

**Cast <u>to</u>** a **[Robot Tool]({{ '/reference/Parameters/Definitions/Robot Tool/' | relative_url }}) parameter:** Cast to the Robot Tool parameter that is defined for this move instruction.

**Cast <u>to</u>** a **[Set Digital Output]({{ '/reference/Parameters/Actions/Instructions/Set Digital Output/' | relative_url }}) parameter:** Cast to the Set Digital Output parameter that is defined for this move instruction.

**Cast <u>to</u>** a **[Speed Data]({{ '/reference/Parameters/Actions/Declarations/Speed Data/' | relative_url }}) parameter:** Cast to the Speed Data parameter that is defined for this move instruction.

**Cast <u>to</u>** a **[Target]({{ '/reference/Parameters/Actions/Declarations/Target/' | relative_url }}) parameter:** Cast to the Target parameter that is defined for this move instruction.

**Cast <u>to</u>** a **[Work Object]({{ '/reference/Parameters/Definitions/Work Object/' | relative_url }}) parameter:** Cast to the Work Object parameter that is defined for this move instruction.

**Cast <u>to</u>** a **[Zone Data]({{ '/reference/Parameters/Actions/Declarations/Zone Data/' | relative_url }}) parameter:** Cast to the Zone Data parameter that is defined for this move instruction.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Movement Type, Circle Point, Target, ID, Speed Data, Zone Data, Time, Robot Tool, Work Object, Set Digital Output. When the parameter is deserialized, it is reconstructed from these values.
