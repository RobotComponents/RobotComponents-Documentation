---
layout: post
title: Speed Data
nav_order: 2001001006
parent: Declarations
grand_parent: Action Parameters
---
## **Description**

[**Action Parameter**]({{ '/reference/Parameters/Actions/index/' | relative_url }})**:** 
Contains the data of a **Speed Data** declaration. 

## **Constructors**

[**Speed Data**]({{ '/reference/Components/Code Generation/Declarative Actions/Speed Data/' | relative_url }})

## **Deconstructors**

[**Deconstruct Speed Data**]({{ '/reference/Components/Deconstruct/Actions/Deconstruct Speed Data/' | relative_url }})

## **Casting methods**

### **Cast from**

**Cast <u>from</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a generic Action parameter. This is only possible if the created Action parameter was constructed from a {{page.title}} parameter.

**Cast <u>from</u>** an **Integer parameter:**  Constructs a {{page.title}} parameter from a primitive Integer parameter. The integer value will be round off to the nearest predefined speeddata value by ABB. Predefined speeddata values are `5`, `10`, `20`, `30`, `40`, `50`, `60`, `80`, `100`, `150`, `200`, `300`, `400`, `500`, `600`, `800`, `1000`, `1500`, `2000`, `2500`, `3000`, `4000`, `5000`, `6000` and `7000`. For example, the integer value `98` will be casted to the predefined speeddata variable `v100`.

**Cast <u>from</u>** a **Number parameter:**  Constructs a {{page.title}} parameter from a primitive Number parameter. The number value will be round off to the nearest predefined speeddata value by ABB. Predefined speeddata values are `5`, `10`, `20`, `30`, `40`, `50`, `60`, `80`, `100`, `150`, `200`, `300`, `400`, `500`, `600`, `800`, `1000`, `1500`, `2000`, `2500`, `3000`, `4000`, `5000`, `6000` and `7000`. For example, the number value `98` will be casted to the predefined speeddata variable `v100`.

**Cast <u>from</u>** a **Text parameter:**  Constructs a {{page.title}} parameter from a primitive Text parameter. Only text values are allowed that start with a `v` followed by a predefined speeddata number. Allowed predefined speeddata text values are `v5`, `v10`, `v20`, `v30`, `v40`, `v50`, `v60`, `v80`, `v100`, `v150`, `v200`, `v300`, `v400`, `v500`, `v600`, `v800`, `v1000`, `v1500`, `v2000`, `v2500`, `v3000`, `v4000`, `v5000`, `v6000` and `v7000`.

**Cast <u>from</u>** a **[Move]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) parameter:** Constructs a {{page.title}} parameter from a Move parameter. The speed data of the move instruction is used.

### **Cast to**

**Cast <u>to</u>** an **[Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter:** Cast to the generic [Action]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) parameter.

## **Transformation methods**

This parameter does not support transformation methods.

## **Morphing methods**

This parameter does not support morphing methods.

## **Serialization**

This parameter is serializable. During serialization, the plugin version and the following values are stored as JSON: Variable Type, Scope, Name, v_tcp, v_ori, v_leax, v_reax, Predefined, Exact Predefined Value. When the parameter is deserialized, it is reconstructed from these values.
