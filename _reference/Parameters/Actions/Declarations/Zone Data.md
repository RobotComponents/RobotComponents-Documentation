---
layout: post
title: Zone Data
nav_order: 2001001009
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Zone Data** declaration. 

## **Constructors**

[**Zone Data**]({{ '/reference/Components/Code Generation/Declarative Actions/Zone Data/' | relative_url }})

## **Deconstructors**

[**Deconstruct Zone Data**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Zone Data/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** an **Integer parameter:** Constructs a {{page.title}} parameter from a primitive Integer parameter. The integer value will be round off to the nearest predefined zonedata value by ABB. Predefined zonedata values are `-1`, `0`, `1`, `5`, `10`, `15`, `20`, `30`, `40`, `50`, `60`, `80`, `100`, `150` and `200`. For example, the integer value `9` will be casted to the predefined zonedata variable `z10`. If the value equals `-1` the precision is interpreted as `fine`.

**Cast <u>from</u>** a **Number parameter:** Constructs a {{page.title}} parameter from a primitive Number parameter. The number value will be round off to the nearest predefined zonedata value by ABB. Predefined zonedata values are `-1`, `0`, `1`, `5`, `10`, `15`, `20`, `30`, `40`, `50`, `60`, `80`, `100`, `150` and `200`. For example, the number value `9` will be casted to the predefined zonedata variable `z10`. If the value equals `-1` the precision is interpreted as `fine`.

**Cast <u>from</u>** a **Text parameter:**  Constructs {{page.title}} parameter from a primitive Text parameter. Only text values are allowed that start with a `z` followed by a predefined zonedata number. Allowed predefined zonedata text values are `fine`, `z0`, `z1`, `z5`, `z10`, `z15`, `z20`, `z30`, `z40`, `z50`, `z60`, `z80`, `z100`, `z150` and `z200`.

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The zone data of the move instruction is used.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Scope, Variable Type, Name, pzone_tcp, pzone_ori, pzone_eax, zone_ori, zone_leax, zone_reax, Predefined, Exact Predefined Value. When the parameter is deserialized, it is reconstructed from these values.
