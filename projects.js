// Edit project content here. Project IDs must remain unique.
const projects = [
  {
    "id": "uas",
    "title": "NSDS Swarm Drone",
    "category": "Aerospace / Structural Analysis",
    "filters": [
      "aerospace",
      "manufacturing"
    ],
    "image": "swarm-complete.webp",
    "intro": "As part of the NSDS Swarm team at Purdue, I worked on a custom quadcopter airframe for synchronized drone shows. Unlike a conventional freestyle drone, the platform needs a common mechanical layout that can be manufactured, assembled, and maintained across multiple aircraft. My work included developing the frame and component packaging in Fusion 360, comparing structural concepts, and evaluating natural frequencies through modal analysis. The current frame has been manufactured, assembled with flight electronics, and flown.",
    "contrib": [
      "Developed the airframe CAD assembly around the motor mounting geometry, central electronics envelope, battery retention, and landing structure. Integrated the perimeter frame and diagonal members into a single braced layout.",
      "Prepared physical 3D-printed frame prototypes to evaluate component fit and assembly access before integrating the motors, propellers, battery, and flight-control hardware.",
      "Performed modal analysis in Fusion 360 to compare vibration modes and identify flexible regions of the airframe. Reviewed landing-leg motion at approximately 166 Hz and perimeter flexure at approximately 232 Hz.",
      "Explored alternative frame geometry using generative design, defining preserved and obstacle regions around mounting interfaces and comparing the predicted mass, displacement, and safety factor of candidate outcomes.",
      "Worked on flight-controller configuration, hardware integration, and tuning through Blackbox logs as part of the Swarm team’s synchronized-flight development."
    ],
    "result": "Manufactured and flight-tested the current custom airframe for the NSDS coordinated drone show platform.",
    "tools": [
      "Fusion 360",
      "Modal analysis",
      "Generative design",
      "3D printing",
      "Flight controller configuration",
      "Blackbox logs",
      "Skybrush"
    ],
    "gallery": [
      [
        "swarm-complete.webp",
        "Integrated flight prototype",
        "The integrated flight prototype demonstrates a common airframe layout that accommodates the flight stack, wiring, motors, battery, and landing structure. Physical flight testing validated the integration of the current design."
      ],
      [
        "swarm-frame.webp",
        "Printed structural prototype",
        "The perimeter creates a continuous load path between motor locations, while diagonal members transfer loads toward the central mounting structure. The printed frame enabled physical fit-up checks and evaluation of assembly access."
      ],
      [
        "drone-cad.png",
        "Component packaging and frame design",
        "The CAD assembly establishes the motor locations, propeller clearances, landing geometry, and electronics envelope before printing. Keeping motor masses and electronics packaging in the model also improves the relevance of the structural study."
      ],
      [
        "drone-modal-7.png",
        "Mode 7 | 166.286 Hz",
        "The simulated mode shape concentrates relative motion near the landing-leg tips. Modal analysis identifies natural frequencies and relative deformation patterns, allowing these modes to be compared with motor and propeller excitation when evaluating resonance risk."
      ],
      [
        "drone-modal-8.png",
        "Mode 8 | 232.452 Hz",
        "This mode is dominated by flexure of the perimeter frame instead of the landing legs. Comparing the two mode shapes helps identify where changes to bracing or local stiffness are most useful. The displacement scale is normalized, not a measured flight deflection."
      ],
      [
        "drone-generative-constraints.png",
        "Generative design constraints",
        "Obstacle geometry preserves the component envelope and propeller clearance while allowing the solver to remove material in the remaining design space. Comparing four outcomes helps evaluate geometry without sacrificing integration requirements."
      ],
      [
        "drone-generative-outcomes.png",
        "Generative design trade study",
        "Compared generative design candidates using predicted mass, maximum displacement, and safety factor to evaluate structural efficiency and identify the tradeoffs between weight and strength."
      ]
    ],
    "summary": "Custom quadcopter airframe for synchronized autonomous drone flight, developed through CAD, structural analysis, and physical prototyping."
  },
  {
    "id": "astro",
    "title": "PSP Astrobotics",
    "category": "Purdue / Robotics & PCB Design",
    "filters": [
      "robotics",
      "manufacturing",
      "controls"
    ],
    "image": "astro-arctos.webp",
    "intro": "Purdue Space Program Astrobotics is developing a custom 7-DOF robotic arm for space-like manipulation tasks. I contributed to the construction of an open-source ARCTOS arm as a physical development platform and designed and fabricated a dedicated test stand for basic pick-and-place operations. The stand provides a consistent workspace for evaluating manipulation and developing test sequences on the assembled arm. I also completed a separate introductory PCB design project in Altium Designer.",
    "contrib": [
      "Contributed to constructing the open-source ARCTOS arm, bringing the existing mechanical design into a physical assembly with articulated joints, actuators, and a gripper.",
      "Designed a dedicated pick-and-place test stand in CAD, locating the reference fixture within the robotic arm’s workspace and designing a common base for the arm and test fixture.",
      "Manufactured the test stand, providing defined object placement locations so repeated manipulation trials can use the same reference geometry rather than an improvised workspace.",
      "Designed a light-sensitive night-light PCB in Altium Designer, including schematic development, component selection, trace routing, and board layout. Completed electrical and manufacturing rule checks."
    ],
    "result": "Completed the ARCTOS arm assembly and fabricated the custom pick-and-place test stand. Completed the night-light PCB design and passed electrical and manufacturing rule checks in Altium.",
    "tools": [
      "ARCTOS",
      "Fusion 360",
      "Altium Designer",
      "PCB layout",
      "Robot integration"
    ],
    "gallery": [
      [
        "astro-arctos.webp",
        "ARCTOS open-source arm assembly",
        "The open-source ARCTOS assembly provides a physical platform for mechanical integration, manipulation, and test development supporting the team’s custom 7-DOF arm design for space-like conditions."
      ],
      [
        "astro-test-stand.png",
        "Pick-and-place test stand",
        "Designed and fabricated a fixed test stand with reference locations within the arm’s workspace. The fixture establishes consistent object placement for repeatable evaluation of pick-and-place sequences."
      ],
      [
        "astro-pcb-layout.png",
        "PCB routing and verification",
        "Designed a compact light-sensitive circuit that switches an LED based on ambient light level. Completed component placement, routing, and electrical and manufacturing rule checks in Altium."
      ],
      [
        "astro-pcb-render.png",
        "PCB 3D design preview",
        "The 3D PCB model supports digital verification of component placement, polarity markings, and mechanical clearance alongside electrical and manufacturing rule checks."
      ]
    ],
    "summary": "Open-source ARCTOS arm assembly and custom pick-and-place test stand for Purdue Space Program Astrobotics."
  },
  {
    "id": "arm",
    "title": "6-DOF Robotic Arm",
    "category": "Robotics / Mechatronics",
    "filters": [
      "robotics",
      "manufacturing",
      "controls"
    ],
    "image": "arm-assembled.png",
    "intro": "I designed and built a low-cost, six-degree-of-freedom robotic arm as an independent mechatronics project. The design integrates custom CAD, printed structural components, geared actuators, and control electronics in a single articulated mechanism. Mechanical development focused on balancing reach, payload capacity, joint stiffness, and the packaging of motors within each link. I also developed a Python interface and inverse-kinematics tools to visualize Cartesian targets and joint motion, providing a foundation for more advanced manipulation tasks.",
    "contrib": [
      "Designed the final articulated assembly in Onshape, including the base, links, joint housings, and motor mounting features. Considered actuator access, assembly clearances, and how loads transfer through each joint.",
      "Selected joint gearing and actuators based on the torque requirements of the arm and the additional load from the end effector and payload.",
      "Manufactured custom components using 3D printing and integrated the mechanical joints, actuators, and control electronics into the final full-size prototype.",
      "Developed inverse-kinematics calculations and a Python control interface for visualizing target positions, joint movement, and commanded paths in three-dimensional space.",
      "Evaluated the completed mechanical assembly through payload and positional-repeatability testing."
    ],
    "result": "The completed arm achieved 5 mm positional repeatability and supported payloads exceeding 2 lb.",
    "tools": [
      "Onshape",
      "ESP32",
      "Python",
      "Inverse kinematics",
      "3D printing"
    ],
    "gallery": [
      [
        "arm-assembled.png",
        "Final 6-DOF arm",
        "The printed structure and geared joints kept the prototype low-cost while supporting useful end-effector loads. The completed mechanical arm demonstrated 5 mm positional repeatability and payload capacity above 2 lb."
      ],
      [
        "arm-cad-final.png",
        "Joint and actuator design",
        "The joint arrangement trades reach and flexibility against torque demand, motor packaging, backlash, and stiffness. CAD allowed joint geometry and gearing to be considered alongside the assembly and wiring before printing components."
      ],
      [
        "arm-control.png",
        "Inverse kinematics and motion control",
        "The Python interface visualizes Cartesian targets, joint positions, and commanded paths. Inverse kinematics provides the link between an end-effector target and the joint angles required to reach it; visualization helps evaluate reachability before running physical movement."
      ]
    ],
    "summary": "Custom six-axis robotic arm with printed mechanical components, geared joints, and a Python motion-control interface."
  },
  {
    "id": "flatpack",
    "title": "Flatpack 3D Printer",
    "category": "Manufacturing / Mechatronics",
    "filters": [
      "manufacturing",
      "controls"
    ],
    "image": "flatpack-complete.webp",
    "intro": "I built and modified the open-source Flatpack compact 3D printer, retaining the original cantilever layout while redesigning several mechanical interfaces and integrating a different control system. The project combines precision motion hardware, printed structural parts, firmware configuration, and measurement-based calibration in a compact platform. I addressed bed-height variation, calibrated the printer’s X and Y resonance responses independently, and configured remote access to the control interface.",
    "contrib": [
      "Redesigned the XY and YZ joiners to adapt the original open-source design to my assembly. These components establish the relationship between the aluminum extrusions and linear motion axes, so alignment and stiffness affect the accuracy of the toolhead.",
      "Assembled the cantilever printer frame, linear motion hardware, heated bed, extruder, and electronics into a compact printer with configured 120 mm travel limits.",
      "Configured Klipper on a Raspberry Pi with a BTT SKR Pico controller, including Moonraker and Mainsail for motion control, configuration, and printer access.",
      "Integrated the Klicky probe and calibrated a 3 × 3 bed mesh to compensate for bed-height variation. Identified X-axis sag during probing, highlighting the importance of the joiner and cantilever stiffness.",
      "Used an ADXL345 accelerometer to measure the X and Y frequency responses and configured axis-specific input shaping rather than applying the same vibration compensation to both axes.",
      "Set up Tailscale remote access and a local Wi-Fi access point for printer control across different network environments."
    ],
    "result": "Completed mechanical assembly, Klipper integration, automatic bed probing, axis-specific input-shaper calibration, and remote printer access.",
    "tools": [
      "Fusion 360",
      "Klipper",
      "Moonraker",
      "Mainsail",
      "Raspberry Pi",
      "BTT SKR Pico",
      "ADXL345",
      "Tailscale"
    ],
    "gallery": [
      [
        "flatpack-complete.webp",
        "Compact printer integration",
        "The compact cantilever architecture and 120 mm configured travel limits reduce overall footprint. Klipper on the Raspberry Pi separates high-level motion planning from the SKR Pico controller, allowing bed probing, input shaping, and network access within a compact platform."
      ],
      [
        "flatpack-joiners.webp",
        "XY and YZ joiner redesign",
        "The joiners locate the aluminum extrusions and linear motion components. Their stiffness and dimensional accuracy directly influence axis perpendicularity, toolhead deflection, and first-layer consistency."
      ],
      [
        "flatpack-assembly.webp",
        "Mechanical fit-up",
        "The cantilever architecture makes joiner stiffness and axis alignment particularly important. Bed-mesh measurements identified X-axis sag, providing data to evaluate structural alignment and configure height compensation."
      ],
      [
        "shaper-x.png",
        "X-axis resonance and input shaping",
        "An ADXL345 measured a dominant response around 50 Hz. Klipper recommended 3HUMP_EI at 80 Hz, with estimated residual vibration of 3.1%. The tradeoff is vibration suppression versus additional smoothing and acceleration limits."
      ],
      [
        "shaper-y.png",
        "Y-axis resonance and input shaping",
        "The Y-axis frequency response has a dominant peak near 16 Hz and differs substantially from the X-axis. Klipper recommended 2HUMP_EI at 39 Hz, demonstrating why each axis needs its own resonance calibration rather than one shared shaper."
      ]
    ],
    "summary": "Modified the open-source Flatpack printer with redesigned joiners, Klipper motion control, probing, and resonance calibration."
  },
  {
    "id": "fpv",
    "title": "FPV Drone Builds",
    "category": "Aerospace / Embedded Controls",
    "filters": [
      "aerospace",
      "controls"
    ],
    "image": "fpv-collection.webp",
    "intro": "I built and configured several FPV aircraft, including custom 5-inch and 3.5-inch freestyle quadcopters. Building individual aircraft from sourced components allowed me to compare differences in motor and propeller selection, battery size, frame layout, mass distribution, and flight response. The work combines mechanical packaging, electrical assembly, flight-controller configuration, and flight testing. I also regularly practice drone racing in simulators and in real flight.",
    "contrib": [
      "Selected compatible motors, propellers, ESCs, flight controllers, batteries, and radio components for multiple frame sizes, balancing component compatibility, available space, and aircraft performance.",
      "Assembled the carbon-fiber frames and flight stacks, mounted the motors and electronics, and soldered power and signal connections to integrate each aircraft.",
      "Configured flight-controller firmware and radio systems, including the settings needed for stable operation and pilot control.",
      "Used flight testing and PID tuning to refine aircraft response, evaluating the balance between agility and oscillation rather than relying only on component specifications.",
      "Practiced racing both in simulation and in actual flight to improve control consistency and lap times."
    ],
    "result": "Built and flight-tested 5-inch and 3.5-inch FPV drones for freestyle and racing, including aircraft capable of speeds exceeding 80 mph.",
    "tools": [
      "Betaflight",
      "Flight controllers",
      "BLDC motors",
      "PID tuning",
      "Soldering",
      "Radio systems"
    ],
    "gallery": [
      [
        "fpv-collection.webp",
        "FPV aircraft across scales",
        "The 5-inch and 3.5-inch builds illustrate the tradeoff between available thrust, inertia, battery capacity, and agility. Component selection and tuning differ with aircraft size and expected flight behavior."
      ],
      [
        "fpv-collection-angle.webp",
        "Airframe comparison",
        "The smaller ducted aircraft and larger open-propeller configurations have different thrust characteristics and protection requirements. Comparing the layouts illustrates packaging and mass-distribution constraints across airframe sizes."
      ],
      [
        "fpv-electronics.webp",
        "Flight electronics integration",
        "Battery retention, flight-stack placement, and cable routing affect mass distribution and the reliability of the electronics under vibration. I integrated the ESC, flight controller, motors, and radio system within a compact frame."
      ],
      [
        "fpv-side.webp",
        "Component clearance and mass distribution",
        "The side profile helps assess battery placement relative to the frame center and the clearance between electronics and propellers. These mechanical constraints are important before flight-controller tuning."
      ],
      [
        "fpv.png",
        "Custom freestyle drone",
        "Motor, propeller, battery, and ESC selection must be matched to the airframe and required thrust. Flight testing and PID tuning help balance responsiveness against oscillations and motor heating."
      ],
      [
        "fpv-build.png",
        "Flight stack and frame integration",
        "The electronics layout balances serviceability and protection against added weight. Soldering, firmware configuration, and subsequent flight testing complete the mechanical and electrical integration."
      ]
    ],
    "summary": "Custom 5-inch and 3.5-inch FPV drones built from individual components, configured and flight-tested for freestyle and racing."
  },
  {
    "id": "tennis",
    "title": "Tennis Ball Collection Robot",
    "category": "Robotics / Product Design",
    "filters": [
      "robotics",
      "manufacturing",
      "controls"
    ],
    "image": "tennis.png",
    "intro": "I designed and built a mobile robot that collects tennis balls from the ground and launches them using an integrated mechanism. The design combines the intake, ball storage and transport, launcher, drivetrain, and electronics within a compact full-size assembly. The central mechanical challenge was maintaining a consistent path between the intake and launcher while allowing the robot to maneuver and operate all mechanisms through a separate controller.",
    "contrib": [
      "Designed the complete robot assembly in CAD, developing the layout of the drivetrain, intake, ball path, launcher, and electronics before manufacturing the components.",
      "Designed a roller intake to guide tennis balls into the robot and integrated the hopper and launching mechanism within the same mechanical assembly.",
      "Considered clearances between the ball path, rollers, frame, motors, and moving parts to reduce interference during collection and launching.",
      "Manufactured structural parts using 3D printing and integrated DC motors and servos into the drivetrain and ball-handling mechanisms.",
      "Developed a custom ESP32-based joystick control system for operating the mobile robot and its mechanisms."
    ],
    "result": "The final full-size robot collected and launched more than 20 tennis balls per minute.",
    "tools": [
      "Onshape",
      "ESP32",
      "Python",
      "DC motors",
      "3D printing"
    ],
    "gallery": [
      [
        "tennis.png",
        "Integrated collection and launch system",
        "The intake, hopper, and launching mechanism must maintain a continuous ball path without jamming. The completed mobile prototype collected and launched over 20 balls per minute."
      ],
      [
        "tennis-cad-final.png",
        "Ball path and mechanism integration",
        "The assembly allowed intake, drivetrain, and launcher clearance to be checked before fabrication. Coordinating the ball path with motor placement reduces interference and helps maintain a compact footprint."
      ]
    ],
    "summary": "Full-size mobile robot combining a roller intake, internal ball path, and tennis ball launcher with ESP32-based control."
  },
  {
    "id": "frc",
    "title": "FRC Competition Robot",
    "category": "High School / Robotics",
    "filters": [
      "robotics",
      "manufacturing",
      "controls"
    ],
    "image": "frc.png",
    "intro": "I served as president of Gryphon Robotics, FIRST Robotics Competition Team 5549, during high school. I led a team of more than 50 members across mechanical design, CAD, electrical, and programming, coordinating the development of a competition robot from initial concepts through manufacturing, integration, and competition testing. Alongside team leadership, I contributed to CAD and structural analysis, fabrication, and robot control software.",
    "contrib": [
      "Led a 50+ member multidisciplinary robotics team, coordinating mechanical, CAD, electrical, and programming work across the design and build season.",
      "Managed subsystem schedules, deadlines, and design reviews for the drivetrain, intake, scoring mechanisms, and autonomous systems.",
      "Contributed to the Onshape robot assembly and structural evaluations using FEA, working with the manufacturing team to integrate developed components.",
      "Contributed to closed-loop controls and autonomous trajectory tracking using Java and WPILib, coordinating software with the electrical and mechanical systems.",
      "Introduced structured task management, technical documentation, and iterative design reviews to improve coordination and reduce integration conflicts between subteams."
    ],
    "result": "The team achieved a third-place division finish at the FIRST Championship.",
    "tools": [
      "Onshape",
      "WPILib",
      "Java",
      "CAN bus",
      "FEA",
      "Precision machining"
    ],
    "gallery": [
      [
        "frc.png",
        "Competition integration",
        "The completed competition robot integrates mechanisms and controls developed across the team. Structured schedules, subsystem design reviews, manufacturing coordination, and integration testing supported the team’s third-place division finish at the FIRST Championship."
      ],
      [
        "frc-design.png",
        "Subsystem coordination in CAD",
        "The shared Onshape assembly coordinated drivetrain, intake, scoring, and electrical packaging. Reviewing interfaces before fabrication reduces conflicts between independently developed subsystems."
      ],
      [
        "frc-fea.png",
        "Structural design verification",
        "FEA is used to identify stress concentrations and compare geometry before manufacturing. For a competition robot, structural weight and stiffness must be balanced against repeated impacts and mechanism accuracy."
      ]
    ],
    "summary": "Mechanical design, controls, and technical leadership as president of high-school FIRST Robotics Competition Team 5549."
  }
];
