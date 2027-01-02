---
layout: post
title: Ungroup Actions
nav_order: 1007003002
parent: Actions
grand_parent: Utility Components
---


## **Description**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** 
Ungroup a set of Actions.

## **Usage**

[**Utility**]({{ '/reference/Components/Utility/index/' | relative_url }})**:** Plug the Group output of the [Group Actions]({{ '/reference/Components/Utility/Actions/Group Actions/' | relative_url }}) component into the Group input of this component; the Actions output returns the list with all the Actions that were stored inside the group. Plug this list into the Actions input of the [RAPID Generator]({{ '/reference/Components/Code Generation/RAPID Generator/' | relative_url }}) component (or into another [Group Actions]({{ '/reference/Components/Utility/Actions/Group Actions/' | relative_url }}) component) to reuse the ungrouped actions in the code generation.

## **Input Parameters**

[**Action Group**]({{ '/reference/Parameters/Actions/Action Group/' | relative_url }}) **(G):** Defines the Group with Actions to be ungrouped.

## **Output Parameters**

[**Actions**]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) **(A):** Contains the list with all the Actions inside the group.
