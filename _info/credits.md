---
title: Credits
layout: post
nav_order: 3000000000
---

## Authors

Robot Components is an open-source project that was initiated by the chair of [Experimental and Digital Design and Construction of the University of Kassel](https://www.uni-kassel.de/fb06/institute/architektur/fachgebiete/experimentelles-und-digitales-entwerfen-und-konstruieren/home). The plugin is currently further developed and maintained by [Arjen Deetman](http://www.arjendeetman.nl). All developers and contributors are listed [here](https://github.com/RobotComponents/RobotComponents/blob/master/AUTHORS.md).

## ABB PC SDK

Robot Components integrates the ABB PC SDK for real-time communication with ABB robots. You can access the SDK used in this project [here](https://developercenter.robotstudio.com/pc-sdk).

## Kinematics solvers
Robot Components uses the OPW kinematics solver as described in the paper ['_An Analytical Solution of the Inverse Kinematics Problem of Industrial Serial Manipulators with an Ortho-parallel Basis and a Spherical Wrist_'](https://www.researchgate.net/publication/264212870_An_Analytical_Solution_of_the_Inverse_Kinematics_Problem_of_Industrial_Serial_Manipulators_with_an_Ortho-parallel_Basis_and_a_Spherical_Wrist) by Mathias Brandstötter, Arthur Angerer, and Michael Hofbaur.

For the GoFa series, Robot Components uses the [Wristy Twisty Solver](https://github.com/RobotComponents/WristyTwistySolver) developed by [Arjen Deetman](http://www.arjendeetman.nl). This kinematics solver is derived from the framework provided in the paper entitled ['_Geometrical Approach to the Inverse Kinematics of 6R Serial Robots With Offset Wrists_']( https://asmedigitalcollection.asme.org/IDETC-CIE/proceedings-abstract/IDETC-CIE2015/57144/V05CT08A016/257391) by Cuong Trinh, Dimiter Zlatanov, Matteo Zoppi, and Rezia Molfino.

## Acknowledgements

We would like to acknowledge [Jose Luis Garcia del Castillo](https://github.com/garciadelcastillo) and [Vicente Soler](https://github.com/visose) for making their Grasshopper plugins [RobotExMachina](https://github.com/RobotExMachina) and [Robots](https://github.com/visose/Robots) available. Even though our approach is different it was helpful for us to see how you implemented certain functionalities and approached certain issues. 

## Documentation website

This documentation website is built with [Jekyll](https://jekyllrb.com/) and uses the [jekyll-gitbook](https://github.com/sighingnow/jekyll-gitbook) theme by [Sighing Now](https://github.com/sighingnow), with modifications in the [fork by Arjen Deetman](https://github.com/arjendeetman/jekyll-gitbook).

## AI assistance

Since the end of 2026, parts of this project are developed, tested, and/or reviewed with assistance of [Mistral AI](https://mistral.ai/).