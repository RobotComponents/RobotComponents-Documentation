---
layout: post
title: Path Generator
nav_order: 1006900003
parent: Simulation Components
grand_parent: Robot Components Categories
---


## **Description**

[**Simulation**]({{ '/reference/Components/Simulation/index/' | relative_url }})**:** 
Generates and displays the movement path for a defined robot based on a list of [Actions]({{ '/reference/Components/Code Generation/index/' | relative_url }}). It can be also used for visually simulating the robot movement inside of Rhino.

**Note:** Every [Action]({{ '/reference/Components/Code Generation/index/' | relative_url }}) except Move Actions will be ignored. The [Inverse Kinematics]({{ '/reference/Components/Simulation/Inverse Kinematics/' | relative_url }}) component can be used to calculate the axis values for a specific [Joint Target]({{ '/reference/Components/Code Generation/Declarative Actions/Joint Target/' | relative_url }}). 

**EXPERIMENTAL:** This component does an estimation of the path and robot movements! The following limitations are known:
- It ignores speed data values.
- It ignores zone data (movement precision) values. 

## **Usage**

[**Simulation**]({{ '/reference/Components/Simulation/index/' | relative_url }})**:** Visualize the robot movement as animation in Rhino by using a slider with range 0.0 to 1.0 for the Animation Slider input parameter of this component.

[**Code Generation**]({{ '/reference/Components/Code Generation/index/' | relative_url }})**:** 
Visualize the robot movement path inside of Rhino by setting the update input parameter of this component to true.



## **Input Parameters**

[**Robot**]({{ '/reference/Parameters/Definitions/Robot/' | relative_url }}) **(R):** Defines the robot.

[**Actions**]({{ '/reference/Parameters/Actions/Action/' | relative_url }}) **(A):** Defines the movement path based on a list of ordered move instructions. A move instruction can be defined by using the [Move]({{ '/reference/Components/Code Generation/Instructive Actions/Move/' | relative_url }}) component. **Note:** All Actions can be plugged into this input but will be ignored except for move instructions.

**Interpolations (I):** Defines the resolution per movement based on an integer value. This means that for every two movement targets additional targets are generated in between them based on the interpolations count. Increase this value to get a smoother animation. **Note:** This can dramatically decrease performance. For performance improvement use a button for the Update Input of this component and only recalculate the movement path when necessary.

**Animation Slider (AS):** Defines the current robot target which the Axis Values output is generated from based on a double input with range from 0 to 1. You can imagine this as sliding through the timeline of the animation.

**Update (U):** Only if set to true, the robot movement path will be calculated. To increase improvement, only update the path when changes were made.

## **Output Parameters**

**Path (P):** Contains the robot movement path as a list with curves.

### **Variable Output Parameters**

Through the right-click menu of the component the following variable output parameters can be added:

[**Movement**]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) **(M):** Contains the current move object.

[**Movements**]({{ '/reference/Parameters/Actions/Instructions/Move/' | relative_url }}) **(Ms):** Contains the move objects of the whole path as a list with move objects.

**Robot End Plane (EP):** Contains the current robot end plane (TCP). 

**Robot End Planes (EPs):** Contains the robot end planes (TCPs) of the whole path as a list with planes. 

**[Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) (RJ):** Contains the current [Robot Joint Position]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}). 

**[Robot Joint Positions]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) (RJs):** Contains the [Robot Joint Positions]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}) of the whole path as a list with [Robot Joint Positions]({{ '/reference/Parameters/Actions/Declarations/Robot Joint Position/' | relative_url }}).

[**Configuration Data**]({{ '/reference/Parameters/Actions/Declarations/Configuration Data/' | relative_url }}) **(CD):** Contains the current Configuration Data.

[**Configurations Datas**]({{ '/reference/Parameters/Actions/Declarations/Configuration Data/' | relative_url }}) **(CDs):** Contains the Configuration Datas of the whole path as a list with [Configuration Datas]({{ '/reference/Parameters/Actions/Declarations/Configuration Data/' | relative_url }}).

**External Axis Planes (EAP):** Contains a list with the current posed external axis planes.

**[External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) (EJ):** Contains the current [External Joint Position]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}).

**[External Joint Positions]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) (EJs):** Contains the [External Joint Positions]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}) of the whole path as a list with [External Joint Positions]({{ '/reference/Parameters/Actions/Declarations/External Joint Position/' | relative_url }}).

**Time (T):** Contains an estimation of the program time in minutes.

**Posed Meshes (PM):** Contains the posed robot and external axis meshes.

**Error Messages (E):** Contains all the error and warning messages that were collected during the path generation. 

## **Menu Items**

Through the right-click menu of the component the following options are available:

**Preview Path:** Enables or disables the preview of the movement path.

**Preview Posed Meshes:** Enables or disables the preview of the posed robot meshes.

**Output current Movement:** Adds an output with the current movement.

**Output all Movements:** Adds an output with all movements.

**Output current Robot End Plane:** Adds an output with the current robot end plane.

**Output all Robot End Planes:** Adds an output with all robot end planes.

**Output current Robot Joint Position:** Adds an output with the current robot joint position.

**Output all Robot Joint Positions:** Adds an output with all robot joint positions.

**Output current Configuration Data:** Adds an output with the current configuration data.

**Output all Configuration Datas:** Adds an output with all configuration datas.

**Output current External Axis Planes:** Adds an output with the current external axis planes.

**Output current External Joint Position:** Adds an output with the current external joint position.

**Output all External Joint Positions:** Adds an output with all external joint positions.

**Output Program Time:** Adds an output with the estimated program time.

**Output all Error Messages:** Adds an output with all error messages.

**Output Posed Meshes:** Adds the Posed Meshes output parameter.

