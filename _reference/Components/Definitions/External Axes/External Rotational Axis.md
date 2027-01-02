---
layout: post
title: External Rotational Axis
nav_order: 1004002002
parent: External Axes
grand_parent: Definition Components
---


## **Description**

[**Definition**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** 
Defines a custom external rotational axis.

## **Usage**

[**Definitions**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** **Note:** You can use the [Quaternion to Plane]({{ '/reference/Components/Utility/Calibration/Quaternion to Plane/' | relative_url }}) component to define the axis plane from the Base Frame data that is defined in controller configuration. The position and orientation of the axis plane has to match with the Base Frame that is defined in the configuration file of the virtual or physical controller. 

[**Definitions**]({{ '/reference/Components/Definitions/index/' | relative_url }})**:** Plug the External Rotational Axis output parameter of this component into the External Rotational Axis input parameter of a [Robot]({{ '/reference/Components/Definitions/Robots/Robot/' | relative_url }}) component. The robot will be attached to the External Linear Axis.

## **Input Parameters**

**Name (N):** Defines the name of the external rotational axis as string.

**Axis Plane (AP):** Defines the axis plane as plane.

**Axis Limits (AL):** Defines the axis limits as list of domains.

**Base Mesh (BM):** Defines the mesh of the external rotational axis base.

**Link Mesh (LM):** Defines the mesh of the external rotational axis link.

### **Variable Input Parameters**

Through the right-click menu of the component the following variable input parameters can be added:

**Axis Logic Number (AL):** Defines the axis logic number of the External Rotational Axis. By default this value is set to `-1`. For that case the axis logic number will be assigned automatically when a new Robot is constructed based on the list order of all attached external axes. The user can overwrite this value by using this Axis Logic Number input parameter. Allowed text values are `A`, `B`, `C`, `D`, `E` and `F`. Lower case text values are also allowed. 

**Moves Robot (MR)**: Defines whether the External Rotational Axis moves a Robot. For an External Rotational Axis the default value is set to `False`. 

## **Output Parameters**

[**External Rotational Axis**]({{ '/reference/Parameters/Definitions/External Rotational Axis/' | relative_url }}) **(ERA):** Contains the External Rotational Axis information.

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Set Axis Logic Number:** Adds the Axis Logic Number input parameter, which sets the logic number of the axis in the controller.

**Set Moves Robot:** Adds the Moves Robot input parameter, which defines whether the axis moves the robot.

