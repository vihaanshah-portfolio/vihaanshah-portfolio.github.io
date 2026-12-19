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
    "intro": "I developed a custom quadcopter airframe for Purdue's NSDS Swarm team to use in coordinated drone shows. The current frame has been manufactured, assembled, and flown.",
    "contrib": [
      "Designed the airframe in Fusion 360, including the motor mounts, perimeter bracing, electronics packaging, battery retention, and landing structure.",
      "3D printed frame prototypes and checked component fit before integrating the flight hardware.",
      "Performed modal analysis to identify vibration modes at approximately 166 Hz and 232 Hz.",
      "Used generative design in Fusion 360 to evaluate alternative lightweight structural geometries. Defined mounting interfaces, obstacle regions, and loading conditions, then compared candidate mass, displacement, stress, and safety factor.",
      "Configured flight hardware and tuned the flight controller using Blackbox logs."
    ],
    "result": "Manufactured and flight-tested the current custom airframe.",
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
        "Current flight-tested airframe."
      ],
      [
        "drone-cad.png",
        "Airframe CAD model",
        ""
      ],
      [
        "drone-modal-7.png",
        "Mode 7 | 166.286 Hz",
        "Relative motion is concentrated at the landing-leg tips."
      ],
      [
        "drone-modal-8.png",
        "Mode 8 | 232.452 Hz",
        "The perimeter frame flexes more prominently in this mode."
      ],
      [
        "drone-generative-constraints.png",
        "Generative design setup",
        "Defined preserve geometry at the mounting interfaces and obstacle geometry around propellers and electronics. Red regions show space excluded from the solver."
      ],
      [
        "drone-generative-outcomes.png",
        "Generative design outcomes",
        "Compared four carbon-fiber-filled PA12 geometries based on predicted mass, displacement, stress distribution, and safety factor. The candidates distribute material differently along the modeled load paths."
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
    "intro": "I 3D printed and assembled components for the open-source ARCTOS arm as part of Purdue Space Program Astrobotics, which is developing a custom 7-DOF arm for space-like conditions. I also designed and fabricated a pick-and-place test stand. Over the summer, I designed a night-light PCB in Altium Designer through Purdue Space Program Summer Projects (PSPSP).",
    "contrib": [
      "3D printed and assembled several ARCTOS mechanical components.",
      "Designed and fabricated a test stand with fixed object placement locations within the arm's workspace.",
      "Created a night-light PCB schematic, selected components, routed traces, and completed electrical and manufacturing rule checks in Altium Designer during PSPSP."
    ],
    "result": "Assembled ARCTOS components, fabricated the test stand, and completed the night-light PCB design.",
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
        "ARCTOS arm assembly",
        ""
      ],
      [
        "astro-test-stand.png",
        "Pick-and-place test stand",
        "Fixed object positions allow repeatable pick-and-place trials."
      ],
      [
        "astro-pcb-layout.png",
        "PSPSP PCB layout",
        "The circuit switches an LED based on ambient light level."
      ],
      [
        "astro-pcb-render.png",
        "PSPSP PCB 3D model",
        ""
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
    "intro": "I designed and built a low-cost six-degree-of-freedom robotic arm using 3D-printed components, geared actuators, and custom control electronics. I developed a Python interface and inverse kinematics to visualize Cartesian targets and joint motion.",
    "contrib": [
      "Designed the base, links, joint housings, and motor mounts in Onshape.",
      "Selected actuators and gearing based on joint torque and payload requirements.",
      "3D printed and assembled the mechanical components and integrated the control electronics.",
      "Developed inverse-kinematics calculations and a Python interface for visualizing target positions, joint motion, and commanded paths.",
      "Tested payload capacity and positional repeatability."
    ],
    "result": "Achieved 5 mm positional repeatability and supported payloads exceeding 2 lb.",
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
        ""
      ],
      [
        "arm-cad-final.png",
        "Robotic arm CAD model",
        ""
      ],
      [
        "arm-control.png",
        "Inverse kinematics and motion control",
        "Python interface for visualizing Cartesian targets and the corresponding joint angles."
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
    "intro": "I built and modified the open-source Flatpack compact 3D printer, redesigned the XY and YZ joiners, and integrated Klipper firmware with a Raspberry Pi and BTT SKR Pico. I calibrated bed probing and input shaping.",
    "contrib": [
      "Redesigned the XY and YZ joiners and assembled the cantilever frame, linear motion hardware, heated bed, extruder, and electronics.",
      "Configured Klipper, Moonraker, and Mainsail on a Raspberry Pi with a BTT SKR Pico controller.",
      "Integrated a Klicky probe and calibrated a 3 x 3 bed mesh to compensate for bed-height variation.",
      "Measured X- and Y-axis resonance with an ADXL345 accelerometer and calibrated input shaping independently for each axis to reduce ringing."
    ],
    "result": "Completed mechanical assembly, Klipper integration, automatic bed probing, and axis-specific input-shaper calibration.",
    "tools": [
      "Fusion 360",
      "Klipper",
      "Moonraker",
      "Mainsail",
      "Raspberry Pi",
      "BTT SKR Pico",
      "ADXL345"
    ],
    "gallery": [
      [
        "flatpack-complete.webp",
        "Assembled Flatpack printer",
        "120 mm configured travel on each axis."
      ],
      [
        "flatpack-joiners.webp",
        "XY and YZ joiner redesign",
        ""
      ],
      [
        "flatpack-assembly.webp",
        "Mechanical assembly",
        ""
      ],
      [
        "shaper-x.png",
        "X-axis resonance and input shaping",
        "Measured vibration with an ADXL345 and compared shapers to balance ringing reduction and acceleration."
      ],
      [
        "shaper-y.png",
        "Y-axis resonance and input shaping",
        "Calibrated the Y axis independently because the moving bed has different resonance characteristics from the X axis."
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
    "image": "fpv-collection-angle.webp",
    "intro": "I built two 5-inch FPV drones, one for freestyle and one for racing, and a 3.5-inch drone. I also used an FPV drone to test radio link quality for a custom radio developed by Purdue's Aerospace and Electronic Systems Society (AESS).",
    "contrib": [
      "Selected motors, propellers, ESCs, flight controllers, batteries, and radio components.",
      "Assembled carbon-fiber frames and flight stacks, mounted electronics, and soldered power and signal connections.",
      "Configured Betaflight and radio systems, and tuned PID settings through flight testing.",
      "Tested the radio link quality of the Purdue AESS custom radio.",
      "Practiced racing in simulation and in actual flight."
    ],
    "result": "Built and flight-tested three FPV drones, including aircraft capable of speeds exceeding 80 mph.",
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
        "fpv-collection-angle.webp",
        "Freestyle and racing builds",
        "Two 5-inch builds and one 3.5-inch build."
      ],
      [
        "fpv-electronics.webp",
        "AESS custom radio link testing",
        "FPV drone used to test radio link quality for Purdue AESS."
      ]
    ],
    "summary": "Two custom 5-inch FPV drones for freestyle and racing, a 3.5-inch build, and radio link testing for Purdue AESS.",
    "videos": [
      [
        "fpv-freestyle.mp4",
        "FPV freestyle flight",
        "Freestyle flight around trees."
      ],
      [
        "fpv-racing.mp4",
        "FPV race course",
        "FPV racing flight through gates."
      ]
    ]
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
    "intro": "I designed and built a mobile robot that collects tennis balls from the ground, stores them in a hopper, and shoots them from a turret that can aim through 360 degrees. The design is almost entirely 3D printed.",
    "contrib": [
      "Designed the drivetrain, roller intake, hopper, ball path, and rotating launcher in Onshape.",
      "Designed a four-ball storage system and a turret that can aim in a full 360-degree arc.",
      "3D printed nearly the entire mechanical assembly and integrated DC motors and servos.",
      "Developed a custom ESP32-based joystick controller for the drivetrain and ball-handling mechanisms."
    ],
    "result": "Holds four tennis balls at a time and shoots at a rate of one ball per second.",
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
        "Completed tennis ball robot",
        "Holds four tennis balls at a time and launches them at a rate of one ball per second. The turret can aim in a 360-degree arc."
      ],
      [
        "tennis-cad-final.png",
        "Tennis ball robot CAD model",
        ""
      ]
    ],
    "summary": "Almost fully 3D-printed mobile robot with a roller intake, four-ball hopper, and 360-degree launching turret."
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
    "intro": "I served as president of FIRST Robotics Competition Team 5549, Gryphon Robotics, during high school. I led more than 50 members across mechanical design, manufacturing, electrical, and programming.",
    "contrib": [
      "Led a 50+ member team through design, manufacturing, integration, and competition.",
      "Managed schedules and design reviews for the drivetrain, intake, scoring mechanisms, and autonomous systems.",
      "Modeled robot components in Onshape, performed FEA, and coordinated manufacturing and integration.",
      "Developed closed-loop controls and autonomous trajectory tracking using Java and WPILib.",
      "Introduced structured task management and technical documentation."
    ],
    "result": "Third-place division finish at the FIRST Championship.",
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
        "Competition robot",
        ""
      ],
      [
        "frc-design.png",
        "Competition robot CAD model",
        ""
      ],
      [
        "frc-fea.png",
        "Structural FEA",
        "Evaluated stress concentrations before manufacturing."
      ]
    ],
    "summary": "Mechanical design, controls, and technical leadership as president of high-school FIRST Robotics Competition Team 5549."
  }
];
