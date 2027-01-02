---
layout: post
title: Group Actions
nav_order: 1007003001
parent: Actions
grand_parent: Utility Components
---


## **Description**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** 
Group a set of Actions.

## **Usage**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** Plug a list of Actions (for example the outputs of the Move, Sync Move On or other instruction and declaration components from the Code Generation category) into the Actions input and give the group a Name; the Group output contains all these Actions bundled as a single Action Group. Plug the Group output into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component to include the whole group in the generated RAPID module, or into the Group input of the [Ungroup Actions]({{ '/reference/Components/Utility/Actions/Ungroup Actions/' | relative_url }}) component to unpack it again.

## **Input Parameters**

**Name (N):** Defines the name of the group with Actions.

[**Actions**]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) **(A):** Defines the set of Actions to store inside the group.

## **Output Parameters**

[**Action Group**]({{ '/reference/Parameters/Actions/Action Group/' | relative_url }}) **(G):** Contains the Group with Actions.
