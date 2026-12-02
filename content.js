/* =====================================================================
   PORTFOLIO CONTENT — this is the only file you need to edit.
   ---------------------------------------------------------------------
   • Add a project:    copy one { ... } block inside "projects: [ ]",
                       paste it after another one and change the text.
   • Remove a project: delete its whole { ... } block (and the comma).
   • Change order:     move the blocks around.
   • Pictures:         put the file in the images/ folder and write its
                       path, e.g.  src: "images/my-part.jpg"
   • Pictures from a website: add  credit  and  creditUrl  — the source
                       is shown under the picture and in "Image credits"
                       at the bottom of the page.
   • Bigger picture:   add  wide: true  to make it take two columns.
   • Bold text:        <b>like this</b>      Line break: <br>
   • Equations:        { math: String.raw`E = mc^2` }   (LaTeX)

   Body blocks you can use anywhere a  body: [ ]  or  summary: [ ]  is:
     "A plain string"                    → paragraph
     { heading: "Title" }                → small heading
     { list: ["one", "two"] }            → bullet list
     { numbered: ["one", "two"] }        → numbered list
     { math: String.raw`...` }           → equation (LaTeX)
     { note: "..." }                     → small grey note
     { table: [["Label", "Value"], ...] }→ two-column table
     { code: `...`, lang: "MATLAB" }     → code block
     { image: { src, caption, credit, creditUrl } } → one picture
     { legend: [{ color: "#b22", label: "Red", text: "..." }] }
     { flow: ["step", "step"], start: "...", loop: "..." } → process chart

   A section can hold  projects: [ ]  (with pictures) or  entries: [ ]
   (a simple dated list, like Education).
   ===================================================================== */

const PORTFOLIO = {

  person: {
    name: "Krishna Panja",
    title: "Mechanical Engineer, M.Eng",
    intro:
      "I work on Mechanical calculations, co-simulation in MATLAB/Simulink, and CAD design. " +
      "This site shows my Master's thesis at MENCK and a selection of my projects. "+
      " I always have fun doing projects and exploring new things, so I started doing my projects on my own along with academic projects.",
    email: "pdvnkrishna@gmail.com",
    linkedin: "https://www.linkedin.com/in/krishna-panja-24a368194",

    // Message box in the Contact section. Messages arrive in your email inbox.
    // 1. Go to https://web3forms.com, enter your email, and you get an access key by email.
    // 2. Paste the key between the quotes below. The box stays hidden until a key is here.
    contactForm: {
      accessKey: "",
      subject: "New message from your portfolio website",
    },
  },

  sections: [

    /* ------------------------------------------------------------------
       SECTION 1: Structural Analysis
       ------------------------------------------------------------------ */
    {
      id: "Structural Mechanics",
      title: "Structural Mechanics",
      intro: [],
      projects: [
        {
          id: "offshore-hammer",
          short: "Offshore hammer co-simulation (Master's thesis)",
          thumb: "images/hammer-axisymmetric-mesh.jpg",   // small picture in the project list at the top (optional)
          software: "MATLAB, Simulink, ANSYS",
          title: "Contact mechanics and structural dynamics of the impulse offshore hammer",
          subtitle: "Co-simulation and object-oriented programming in MATLAB/Simulink",
          facts: [
            ["Project", "Co-simulation of MHU3500, MHU4400, MHU6000 (incl. MNRU) hydraulic hammers"],
            ["Objective", "Simulate dynamic piling behaviour under real operating loads"],
            ["Company", "MENCK GmbH, Kaltenkirchen, Germany"],
            ["Duration", "October 2024 – March 2025"],
            ["Tools", "MATLAB (OOP), Simulink, Simscape"],
            ["Key result", "95% accuracy vs. ANSYS 2D reference model (5% deviation)"],
          ],
          summary: [
            "MENCK hammers are among the world's largest offshore hydraulic pile driving hammers, rated at 3,500 kJ, 4,400 kJ and 6,000 kJ impact energy. " +
            "The objective of this thesis was to develop a validated co-simulation model by replacing the spring-damper model with an object-oriented MATLAB 1D FEM in Simulink. " +
            "The model captures the full hydraulic and dynamic behaviour of the hammer during piling, including hydraulic actuation, structural impact and kinematic load transfer under real offshore operating loads.",
          ],
          images: [
            {
              src: "images/hammer-cut-view.png",
              caption: "A typical offshore MENCK hammer, cut view",
              credit: "",      // TODO: add the website this picture came from, e.g. "MENCK GmbH"
              creditUrl: "",   // TODO: and the link to that page
            },
            {
              src: "images/hammer-axisymmetric-mesh.jpg",
              caption: "Meshing of the 2D axisymmetric hydraulic hammer: ram, anvil, ring and pile",
            },
            {
              src: "images/pile-stress-comparison.jpg",
              caption: "Pile stresses from ANSYS and the 1D FEM compared. In both cases the stresses stay below the offshore pile steel yield strength (350 MPa).",
            },
          ],
          body: [
            { heading: "Result" },
            { table: [
              ["Reference model", "Previous spring-damper model"],
              ["Configurations tested", "8 hammer configurations"],
              ["Accuracy achieved", "95% (5% deviation from ANSYS standard simulations)"],
              ["Key metrics validated", "Peak impact force, kinematics, dynamics, hydraulics, energy transfer, stresses, strains"],
              ["Improvement vs. baseline", "48% accuracy improvement over the spring-damper model"],
            ] },
            "<b>Tools and programming:</b> PTC Creo, FEM calculations, ANSYS, MATLAB, Python, Simulink integration, Excel, LaTeX",
            "<b>Role:</b> Sole developer of the MATLAB OOP code, Simulink models, PTC Creo CAD models, ANSYS simulations, implementation of numerical models, and validation under R&amp;D supervision at MENCK.",
          ],

          // The step-by-step method. Shown behind a "Read the full method" button.
          method: [
            {
              title: "First-principles modelling approach",
              body: [
                "The hammer system was simplified into a 1D FEM model representing the motion of the ram, anvil, ring and pile during impact, replacing the previously used spring-damper approximation.",
                { math: String.raw`M\ddot{u} + C\dot{u} + Ku = F(t)` },
                { note: "The FEM had already been developed by MENCK, but it was not validated and showed non-physical oscillations in the solution." },
              ],
            },
            {
              title: "Key physical constraints",
              body: [
                "An FEM needs an optimum mesh and time step for the solution to converge and to be accurate. Therefore, the hammer CAD parts were created from 2D drawings in PTC Creo, and an ANSYS static structural analysis was performed on them.",
                "Due to axial symmetry, all components were converted to 2D axisymmetric surface profiles for ANSYS. This reduced the element count by about 95% compared with full 3D while preserving all behaviour relevant to axial impact loading.",
                { heading: "Mesh convergence via energy conservation" },
                { math: String.raw`E_{total} = KE + SE + E_{other}` },
                { list: ["Mesh sweep identified a 120 mm element size", "Energy error &lt; 0.01%"] },
                { heading: "Time step via the CFL condition" },
                "The stress wave speed governs the time-step selection:",
                { math: String.raw`t_{crt} = f \cdot \frac{l}{C_s} = 1 \cdot \frac{0.12}{\sqrt{2.1 \times 10^{11} / 7850}} = 0.023201\ \text{ms}` },
                { note: "f = scaling factor, l = element length (120 mm), C<sub>s</sub> = √(E/ρ) = wave speed, E = 2.1 × 10<sup>11</sup> Pa (Young's modulus), ρ = 7850 kg/m³ (material density)" },
                { list: [
                  "Element length: 120 mm",
                  "Selected time step: 0.02 ms (Δt &lt; t<sub>crt</sub>)",
                  "Ensures accurate wave resolution without numerical instability",
                ] },
              ],
            },
            {
              title: "Preprocessing",
              body: [
                "Before the numerical calculation, the preprocessing inputs are defined. The stiffness matrix K is formed from the stiffness of all parts of the hammer (ram, anvil, ring and pile) using classical axial stress theory:",
                { math: String.raw`k = \frac{E \cdot A}{l}` },
                "Classical axial stiffness equations were invalid because the component diameter was significantly larger than its height, causing lateral deformation effects. Therefore, stiffness was extracted directly using nonlinear FEA with representative impact magnitudes, where the relative displacement removes pile compliance:",
                { math: String.raw`k = \frac{\max F}{x_{top}^{Anvil/Ring} - x_{top}^{Pile}}` },
                "This avoided the systematic overestimation that occurs with k = EA/L. All component stiffnesses were then assembled into the stiffness matrix.",
              ],
            },
            {
              title: "Boundary conditions",
              body: [
                { list: [
                  "Velocity of the ram: v<sub>1</sub> = −6.3 m/s",
                  "Total force on the system: F<sub>tmp</sub> = soil force − hydraulic pressure force + friction force",
                  "Initial static displacement due to gravity: u<sub>1</sub> = K<sup>−1</sup>·M·g",
                ] },
              ],
            },
            {
              title: "Equation of motion with the generalized-alpha method",
              body: [
                "A numerically stable implicit time-integration scheme (generalized-alpha method) was implemented to eliminate the non-physical oscillations of the previous solver while preserving the physical impact response.",
                { math: String.raw`\begin{aligned} &M(1.818\,a - 0.818\,a_n) + C(0.909\,V_2\,a + 0.909\,v_{tmp} + 0.091\,v_n) \\ &+ K(0.909\,U_2\,a + 0.909\,u_{tmp} + 0.091\,u_n) = F_{tmp} \end{aligned}` },
                "The method solves displacement, velocity and acceleration at every time step:",
                { flow: [
                    "Calculate the equation terms from the previous time-step values",
                    "Solve for the current time-step acceleration (<i>a</i> in the equation)",
                    "Using <i>a</i>, update the velocity, acceleration and displacement of the current time step",
                    "Update the contact forces using the resulting nodal displacements at that time step",
                  ],
                  start: "Start from time t<sub>2</sub>, t<sub>3</sub>, … t<sub>end</sub>",
                  loop: "Repeat for the next time step until t<sub>end</sub>",
                  caption: "Generalized-alpha algorithm: current dynamics and kinematics are calculated from previous and current time values",
                },
              ],
            },
            {
              title: "Post-processing and key results",
              body: [
                "The simulation computed impact forces, structural response, stress propagation and energy transfer throughout the hammer system.",
                { list: [
                  "Peak compressive stress: <b>−137.95 MPa</b>",
                  "Occurs at about 12 ms (stress wave arrival at the pile tip)",
                  "Below the steel yield limit (350–460 MPa)",
                ] },
                "Structural integrity was confirmed under maximum impact loading.",
              ],
            },
            {
              title: "Validation against high-fidelity FEM",
              body: [
                "The 1D FEM model was validated against full 2D axisymmetric ANSYS transient simulations across multiple hammer configurations.",
                { numbered: [
                  "Energy evolution: strong correlation",
                  "Kinematics: near-identical motion response",
                  "Contact forces and stresses: consistent axial trends (2D includes additional shear effects)",
                ] },
                "The legacy spring-damper model showed an impact force error of 74–81% and a displacement error of 400–820%. This demonstrates that empirical contact modelling is not physically valid for impact wave propagation systems.",
              ],
            },
            {
              title: "Engineering impact",
              body: [
                "The validated physics-based model was integrated into a MATLAB/Simulink hydraulic simulation, replacing the empirical hard-stop model F = k·x + c·v with the FEM formulation.",
                { numbered: [
                  "Physically accurate impact force prediction",
                  "Elimination of artificial rebound and double-impact artefacts",
                  "Improved coupling between hydraulic and structural domains",
                  "Realistic system-level dynamic behaviour",
                ] },
              ],
            },
            {
              title: "Design recommendations",
              body: [
                { list: [
                  "Any change to anvil or ring geometry requires recalculating stiffness.",
                  "Switch valves only after the ram has fully rebounded, to avoid overload.",
                  "At high MNRU blow rates, adjust the reversal point to prevent damage.",
                  "Pile head safety factor must be ≥ 2.54; recheck above about 8,000 kJ.",
                  "Optimise the anvil/ring contact to improve energy transfer efficiency.",
                ] },
              ],
            },
            {
              title: "Object-oriented layout in a System object",
              body: [
                "After the 1D FEM was validated against ANSYS, it was integrated into Simulink through co-simulation. " +
                "A System object is a special Simulink block for writing MATLAB scripts in OOP format. It is used to study or simulate the dynamic behaviour of mechanical and embedded systems through co-simulation. " +
                "A typical layout has a class definition, properties, methods and functions:",
                { lang: "MATLAB", code:
`classdef untitled < matlab.System
    % untitled Add summary here
    %
    % This template includes the minimum set of functions required
    % to define a System object.

    % Public, tunable properties
    properties
    end

    % Pre-computed constants or internal states
    properties (Access = private)
    end

    methods (Access = protected)
        function setupImpl(obj)
            % Perform one-time calculations, such as computing constants
        end

        function y = stepImpl(obj,u)
            % Implement algorithm. Calculate y as a function of input u
            % and internal states.
            y = u;
        end

        function resetImpl(obj)
            % Initialize / reset internal properties
        end
    end
end` },
              ],
            },
            {
              title: "Co-simulation",
              body: [
                "A represents Simulink and B the OOP MATLAB (System object) algorithm. Data is exchanged at every time step, T<sub>0</sub>, T<sub>1</sub> … T<sub>end</sub>.",
                { list: [
                  "Combines different simulations",
                  "Models with individual solvers",
                  "Each solver (A, B) runs its own time steps",
                  "Data exchange keeps the results synchronised and accurate",
                  "Expands tool capabilities",
                  "<b>Co-simulation achieved through a MATLAB System object</b>",
                ] },
                { image: { src: "images/co-simulation-scheme.png", caption: "Co-simulation scheme: Simulink (A) and the System object (B) exchange data at every time step" } },
              ],
            },
            {
              title: "Simulink integration",
              body: [
                "The Simulink hydraulic and mechanical circuits pass their data to the OOP block and take its output, the impact force F, for further computation.",
                { image: { src: "images/simulink-oop-block.png", caption: "Mechanical, control and hydraulic Simulink circuits connected to the OOP block" } },
              ],
            },
          ],
        },
        {
          id: "e-frame-calculator",
          short: "E-frame wall bracket: screw sizing calculator",
          software: "HTML, JavaScript",
          title: "Wall-mounted E-frame: screw sizing calculator",
          subtitle: "Interactive hand calculation from self-weight to screw size",
          facts: [
            ["Type", "Interactive web calculator"],
            ["Method", "Beam theory, bolt-group equilibrium, von Mises"],
            ["Inputs", "Bar size, lengths, density, screw positions, allowable stress"],
            ["Output", "Moment at the wall, screw forces, smallest screw size"],
          ],
          body: [
            "A frame of three cantilever arms, joined at their far ends by a back bar, is screwed to a wall. The calculator follows the load path step by step: self-weight, load on each arm, moment at the wall, force in each screw, and the smallest screw that works. Every value can be changed, and empty fields use the defaults.",
            `<a class="btn primary" href="bracket-calculator/">Open the calculator →</a>`,
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------
       SECTION 2: CAD
       ------------------------------------------------------------------ */
    {
      id: "cad",
      title: "CAD",
      intro: [
        "A selection of my CAD projects. Most 3D models and technical drawings were created in Creo Parametric. My Bachelor's project was modelled in SolidWorks.",
      ],
      skills: [
        "<b>Software:</b> PTC Creo Parametric, AutoCAD, CATIA, SolidWorks",
        "<b>Surface modelling:</b> for aerodynamic freeform surfaces",
        "<b>Extrude, revolve, pattern, mirror:</b> for standard and repeated geometry",
        "<b>Assembly constraints:</b> for functional, motion-capable assemblies",
        "<b>Sheet metal design:</b> wall, bend, flat pattern (unfold)",
        "<b>Technical drawings:</b> dimensioning per ISO 2768",
      ],
      projects: [
        {
          id: "jet-engine",
          short: "Turbine engine (jet engine)",
          software: "Creo Parametric",
          title: "Turbine engine (jet engine)",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Assembly with cross-sections"],
          ],
          images: [
            { src: "images/jet-engine-section.jpg", caption: "Cross-section with compressor, combustion chamber and turbine", wide: true },
            { src: "images/jet-engine-iso.jpg", caption: "Fan and nacelle" },
            { src: "images/jet-engine-core.png", caption: "Engine core without nacelle" },
            { src: "images/jet-engine-core-section.jpg", caption: "Core cross-section" },
            { src: "images/jet-engine-wireframe.png", caption: "Wireframe view" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Surface modelling:</b> nacelle and blade profiles, for aerodynamic curved geometry",
              "<b>Revolve:</b> casing and shaft, both rotationally symmetric",
              "<b>Circular pattern:</b> compressor and turbine blades, for exact repetition around the axis",
              "<b>Assembly constraints:</b> concentric/coincident, for correct alignment of compressor, combustion chamber and turbine",
            ] },
            { heading: "Cross-section colour code" },
            { legend: [
              { color: "#b8282e", label: "Red", text: "compressor (compresses the air)" },
              { color: "#e3922f", label: "Yellow/orange", text: "combustion chamber (combustion)" },
              { color: "#2430b8", label: "Blue", text: "turbine (drives compressor and fan)" },
              { color: "#9ea3a9", label: "Grey", text: "fixed components (fan, nacelle, casing)" },
            ] },
          ],
        },
        {
          id: "ic-engine",
          short: "Internal combustion engine",
          software: "Creo Parametric",
          title: "Internal combustion engine",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Assembly"],
          ],
          images: [
            { src: "images/ic-engine.jpg", caption: "Piston, connecting rod, crankshaft and gear train" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Extrude and revolve:</b> piston and cylinder, cylindrical base geometry",
              "<b>Draft:</b> crankcase, designed as a cast component",
              "<b>Circular pattern:</b> gears, for even tooth spacing",
              "<b>Assembly constraints:</b> piston, connecting rod, crankshaft, for correct motion kinematics",
            ] },
          ],
        },
        {
          id: "robotic-gripper",
          short: "Robotic gripper",
          software: "Creo Parametric",
          title: "Robotic gripper (robotic arm)",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Assembly with exploded view"],
          ],
          images: [
            { src: "images/gripper-assembly.jpg", caption: "Assembled gripper" },
            { src: "images/gripper-exploded.jpg", caption: "Exploded view showing the drive mechanism" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Mirror:</b> two gripper jaws, for symmetric construction",
              "<b>Assembly constraints (revolute joint):</b> for the clamping motion",
              "<b>Exploded view:</b> shows the internal drive mechanism and all individual parts",
            ] },
          ],
        },
        {
          id: "sheet-metal",
          short: "Sheet metal bracket and drawing",
          software: "Creo Parametric",
          title: "Sheet metal part",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Sheet metal part with technical drawing"],
          ],
          images: [
            { src: "images/sheet-metal-bracket.jpg", caption: "Sheet metal bracket" },
            { src: "images/sheet-metal-drawing.png", caption: "Technical drawing: flat pattern and profile view with overall size, hole pattern, bend radii and angles", wide: true },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Sheet metal features (wall, bend):</b> bracket designed in Creo",
              "<b>Flat pattern:</b> calculated automatically, forming the basis for the manufacturing drawing",
              "<b>Technical drawing (Creo):</b> real dimensioning, including overall size, hole pattern, bend radii and angles",
            ] },
          ],
        },
        {
          id: "weed-removal",
          short: "Weed removal machine (Bachelor's thesis)",
          software: "SolidWorks",
          title: "Weed removal machine (Bachelor's thesis)",
          facts: [
            ["Software", "SolidWorks"],
            ["Type", "Assembly, Bachelor's thesis"],
          ],
          images: [
            { src: "images/weed-removal-machine.jpg", caption: "Weed removal machine assembly" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Extrude:</b> frame as the base structure",
              "<b>Revolve:</b> handle, cylindrical geometry",
              "<b>Mirror and pattern:</b> working elements arranged symmetrically",
              "<b>Assembly constraints:</b> all components connected into one functional assembly",
            ] },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------
       SECTION 3: BUILD PROJECTS
       ------------------------------------------------------------------ */
    {
      id: "build",
      title: "Build projects",
      intro: [],
      projects: [
        {
          id: "rc-flying-wing",
          short: "RC flying wing",
          software: "Hand-built",
          thumb: "images/rc-wing-field.jpg",
          title: "Radio-controlled flying wing",
          subtitle: "Tailless swept wing built at the RC Delta Wing Aircraft workshop, with winglets, elevons and an electric pusher motor",
          facts: [
            ["Type", "Tailless swept flying wing"],
            ["Material", "Corrugated polypropylene sheet"],
            ["Propulsion", "Brushless motor, pusher layout"],
            ["Control", "2 elevons for pitch and roll"],
            ["Workshop", "RC Delta Wing Aircraft, SRKR College of Engineering, Bhimavaram"],
            ["Date", "29–30 January 2019"],
            ["Span (estimated)", "≈ 1.0 m"],
          ],
          summary: [
            "A radio-controlled flying wing that I built in a team during a two-day RC Delta Wing Aircraft workshop at SRKR College of Engineering, Bhimavaram, in January 2019. " +
            "The workshop was organised by SANKETA'19 (SRKR College of Engineering) and Anvira Edustation, Mumbai. " +
            "The aircraft has no tail: the swept wing, the winglets at the tips and two elevons give it stability and control. " +
            "The airframe is cut from corrugated polypropylene sheet, and an electric motor at the trailing edge pushes it forward.",
            // Add here if you like: what you did yourself and how it flew.
          ],
          images: [
            { src: "images/rc-wing-field.jpg", caption: "The finished flying wing on the field" },
            { src: "images/rc-wing-electronics.jpg", caption: "Setting up the electronics with the transmitter: battery, ESC, receiver, two elevon servos and the pusher motor" },
            { src: "images/rc-certificate.jpg", caption: "Certificate of participation, RC Delta Wing Aircraft workshop, 29–30 January 2019 (certificate number and signature blurred)" },
          ],
          body: [
            { image: { src: "images/flying-wing-planform.svg", caption: "Top view with the estimated neutral point and balance point. Dimensions estimated from the photos." } },
            { heading: "How it stays stable without a tail" },
            { list: [
              "<b>Pitch:</b> a normal aircraft uses its tailplane for pitch stability. A flying wing gets it from the position of its centre of gravity (CG), which must sit ahead of the neutral point. Because the wing is swept back, the wing tips lie behind the CG and work like a small tailplane. Flying wings are normally flown with the elevons trimmed slightly up (reflex) to balance the nose-down moment of the wing.",
              "<b>Yaw:</b> there is no fin, so the winglets act as vertical stabilisers. On a swept wing they sit well behind the CG, so they have a long lever arm and turn the nose back into the airflow after a disturbance.",
              "<b>Roll:</b> sweep has a stabilising effect similar to dihedral. In a sideslip the leading wing meets the air more directly, produces more lift and rolls the aircraft back towards level.",
              "<b>Control:</b> each elevon has its own servo. Both moving together change pitch, and moving in opposite directions they roll the aircraft. The transmitter mixes the two commands (elevon mixing).",
              "<b>Pusher motor:</b> the motor sits at the centre of the trailing edge. The wing gets clean air at the front, and the motor and propeller are protected at the back in a nose-first landing.",
            ] },
            { heading: "Materials and build" },
            { list: [
              "<b>Corrugated polypropylene sheet:</b> cheap, tough and waterproof, and easy to cut, score and fold. The flutes run along the span, which stiffens the wing in bending.",
              "<b>Leading edge:</b> covered with tape to protect it against knocks.",
              "<b>Winglets:</b> cut from the same sheet using the flat pattern below. The 180 mm root edge matches the wing-tip chord.",
              "<b>Electronics:</b> brushless outrunner motor on a wooden mount, electronic speed controller (ESC), LiPo battery, receiver, two micro servos with pushrods and control horns, and a radio transmitter.",
            ] },
            { image: { src: "images/winglet-drawing.svg", caption: "Winglet flat pattern, redrawn from the original hand sketch (mm)" } },
            { heading: "Estimated design data" },
            { note: "No measurements were recorded during the workshop. These values are reconstructed from the photos, using the 180 mm winglet root (equal to the tip chord) as the scale, and typical masses for the parts used." },
            { table: [
              ["Wingspan", "≈ 1.0 m"],
              ["Chord (constant along the span)", "≈ 180 mm"],
              ["Leading-edge sweep", "≈ 23°"],
              ["Wing area", "≈ 0.18 m²"],
              ["Aspect ratio", "≈ 5.6"],
              ["All-up mass", "≈ 0.5 kg"],
              ["Wing loading", "≈ 28 g/dm²"],
              ["Neutral point", "≈ 151 mm behind the nose"],
              ["Balance point (CG)", "≈ 133–142 mm behind the nose (5–10% static margin)"],
              ["Stall speed", "≈ 7.5–8 m/s"],
            ] },
          ],
          methodLabel: "Show the calculations",
          methodCloseLabel: "Hide the calculations",
          method: [
            {
              title: "Geometry from the photos",
              body: [
                "The winglet root edge is 180 mm long and is cut to fit the wing tip, so the tip chord is 180 mm. In the top-view photos the chord stays almost constant along the span, and the span is about 5.5 chord lengths, which gives a span of about 1.0 m. The angle between the two leading edges gives a sweep of about 23°.",
                { math: String.raw`S = b \cdot c = 1.0 \times 0.18 = 0.18\ \text{m}^2 \qquad AR = \frac{b^2}{S} = \frac{1.0^2}{0.18} \approx 5.6` },
              ],
            },
            {
              title: "Mean aerodynamic chord (MAC)",
              body: [
                "For a constant-chord swept wing, the MAC equals the chord (180 mm) and lies halfway along each half-span, at y = b/4 = 250 mm. Because of the sweep, its leading edge sits behind the nose by:",
                { math: String.raw`x_{MAC} = \frac{b}{4}\tan\Lambda = 250 \cdot \tan 23^\circ \approx 106\ \text{mm}` },
              ],
            },
            {
              title: "Neutral point",
              body: [
                "The aerodynamic centre lies at about 25% of the MAC. For a wing without a tail, this is the neutral point of the whole aircraft:",
                { math: String.raw`x_{NP} = x_{MAC} + 0.25\,c = 106 + 45 \approx 151\ \text{mm}` },
              ],
            },
            {
              title: "Balance point and static margin",
              body: [
                "A static margin (SM) of 5–10% of the MAC is a common starting point for a flying wing:",
                { math: String.raw`x_{CG} = x_{NP} - SM \cdot c = 151 - (0.05 \ldots 0.10) \cdot 180 \approx 133 \ldots 142\ \text{mm}` },
                { list: [
                  "CG further forward: more stable, but needs more up-elevon and lands faster.",
                  "CG closer to the neutral point: more agile, but less forgiving.",
                  "CG behind the neutral point: unstable in pitch and very hard to fly.",
                ] },
              ],
            },
            {
              title: "Mass, wing loading and stall speed",
              body: [
                "Estimated mass from typical parts: airframe about 130 g, battery 110–180 g, motor 50–70 g, ESC about 30 g, receiver and two micro servos about 30 g, wiring, pushrods and tape about 50 g. That gives about 0.45–0.5 kg; the calculations use 0.5 kg.",
                { math: String.raw`\frac{W}{S} = \frac{0.5\ \text{kg}}{0.18\ \text{m}^2} \approx 2.8\ \text{kg/m}^2 = 28\ \text{g/dm}^2` },
                "With a maximum lift coefficient of about 0.7–0.8 for this simple wing section:",
                { math: String.raw`V_s = \sqrt{\frac{2\,m\,g}{\rho\,S\,C_{L,max}}} = \sqrt{\frac{2 \cdot 0.5 \cdot 9.81}{1.225 \cdot 0.18 \cdot 0.8}} \approx 7.5\ \text{m/s}` },
                { note: "With C<sub>L,max</sub> = 0.7 the stall speed rises to about 8 m/s (about 29 km/h)." },
              ],
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------
       SECTION 4: EDUCATION
       Each { ... } is one degree. Copy a block to add one, delete to remove.
       ------------------------------------------------------------------ */
    {
      id: "education",
      title: "Education",
      entries: [
        {
          dates: "",   // e.g. "2023 – 2025"
          title: "M.Eng. Renewable Energy Systems",
          place: "Hochschule Nordhausen, Germany",
          body: [
            "Master's thesis at MENCK GmbH: <a href=\"#offshore-hammer\">Contact mechanics and structural dynamics of the impulse offshore hammer</a>",
          ],
        },
        {
          dates: "",   // e.g. "2016 – 2020"
          title: "B.Eng. Mechanical Engineering",
          place: "JNTU Kakinada, India",
          body: [
            "Bachelor's thesis: <a href=\"#weed-removal\">Weed removal machine</a>",
          ],
        },
      ],
    },
  ],
};/* =====================================================================
   PORTFOLIO CONTENT — this is the only file you need to edit.
   ---------------------------------------------------------------------
   • Add a project:    copy one { ... } block inside "projects: [ ]",
                       paste it after another one and change the text.
   • Remove a project: delete its whole { ... } block (and the comma).
   • Change order:     move the blocks around.
   • Pictures:         put the file in the images/ folder and write its
                       path, e.g.  src: "images/my-part.jpg"
   • Pictures from a website: add  credit  and  creditUrl  — the source
                       is shown under the picture and in "Image credits"
                       at the bottom of the page.
   • Bigger picture:   add  wide: true  to make it take two columns.
   • Bold text:        <b>like this</b>      Line break: <br>
   • Equations:        { math: String.raw`E = mc^2` }   (LaTeX)

   Body blocks you can use anywhere a  body: [ ]  or  summary: [ ]  is:
     "A plain string"                    → paragraph
     { heading: "Title" }                → small heading
     { list: ["one", "two"] }            → bullet list
     { numbered: ["one", "two"] }        → numbered list
     { math: String.raw`...` }           → equation (LaTeX)
     { note: "..." }                     → small grey note
     { table: [["Label", "Value"], ...] }→ two-column table
     { code: `...`, lang: "MATLAB" }     → code block
     { image: { src, caption, credit, creditUrl } } → one picture
     { legend: [{ color: "#b22", label: "Red", text: "..." }] }
     { flow: ["step", "step"], start: "...", loop: "..." } → process chart

   A section can hold  projects: [ ]  (with pictures) or  entries: [ ]
   (a simple dated list, like Education).
   ===================================================================== */

const PORTFOLIO = {

  person: {
    name: "Krishna Panja",
    title: "Mechanical Engineer, M.Eng",
    intro:
      "I work on Mechanical calculations, co-simulation in MATLAB/Simulink, and CAD design. " +
      "This site shows my Master's thesis at MENCK and a selection of my projects. "+
      " I always have fun doing projects and exploring new things, so I started doing my projects on my own along with academic projects.",
    email: "pdvnkrishna@gmail.com",
    linkedin: "https://www.linkedin.com/in/krishna-panja-24a368194",

    // Message box in the Contact section. Messages arrive in your email inbox.
    // 1. Go to https://web3forms.com, enter your email, and you get an access key by email.
    // 2. Paste the key between the quotes below. The box stays hidden until a key is here.
    contactForm: {
      accessKey: "",
      subject: "New message from your portfolio website",
    },
  },

  sections: [

    /* ------------------------------------------------------------------
       SECTION 1: Structural Analysis
       ------------------------------------------------------------------ */
    {
      id: "Structural Mechanics",
      title: "Structural Mechanics",
      intro: [],
      projects: [
        {
          id: "offshore-hammer",
          short: "Offshore hammer co-simulation (Master's thesis)",
          thumb: "images/hammer-axisymmetric-mesh.jpg",   // small picture in the project list at the top (optional)
          software: "MATLAB, Simulink, ANSYS",
          title: "Contact mechanics and structural dynamics of the impulse offshore hammer",
          subtitle: "Co-simulation and object-oriented programming in MATLAB/Simulink",
          facts: [
            ["Project", "Co-simulation of MHU3500, MHU4400, MHU6000 (incl. MNRU) hydraulic hammers"],
            ["Objective", "Simulate dynamic piling behaviour under real operating loads"],
            ["Company", "MENCK GmbH, Kaltenkirchen, Germany"],
            ["Duration", "October 2024 – March 2025"],
            ["Tools", "MATLAB (OOP), Simulink, Simscape"],
            ["Key result", "95% accuracy vs. ANSYS 2D reference model (5% deviation)"],
          ],
          summary: [
            "MENCK hammers are among the world's largest offshore hydraulic pile driving hammers, rated at 3,500 kJ, 4,400 kJ and 6,000 kJ impact energy. " +
            "The objective of this thesis was to develop a validated co-simulation model by replacing the spring-damper model with an object-oriented MATLAB 1D FEM in Simulink. " +
            "The model captures the full hydraulic and dynamic behaviour of the hammer during piling, including hydraulic actuation, structural impact and kinematic load transfer under real offshore operating loads.",
          ],
          images: [
            {
              src: "images/hammer-cut-view.png",
              caption: "A typical offshore MENCK hammer, cut view",
              credit: "",      // TODO: add the website this picture came from, e.g. "MENCK GmbH"
              creditUrl: "",   // TODO: and the link to that page
            },
            {
              src: "images/hammer-axisymmetric-mesh.jpg",
              caption: "Meshing of the 2D axisymmetric hydraulic hammer: ram, anvil, ring and pile",
            },
            {
              src: "images/pile-stress-comparison.jpg",
              caption: "Pile stresses from ANSYS and the 1D FEM compared. In both cases the stresses stay below the offshore pile steel yield strength (350 MPa).",
            },
          ],
          body: [
            { heading: "Result" },
            { table: [
              ["Reference model", "Previous spring-damper model"],
              ["Configurations tested", "8 hammer configurations"],
              ["Accuracy achieved", "95% (5% deviation from ANSYS standard simulations)"],
              ["Key metrics validated", "Peak impact force, kinematics, dynamics, hydraulics, energy transfer, stresses, strains"],
              ["Improvement vs. baseline", "48% accuracy improvement over the spring-damper model"],
            ] },
            "<b>Tools and programming:</b> PTC Creo, FEM calculations, ANSYS, MATLAB, Python, Simulink integration, Excel, LaTeX",
            "<b>Role:</b> Sole developer of the MATLAB OOP code, Simulink models, PTC Creo CAD models, ANSYS simulations, implementation of numerical models, and validation under R&amp;D supervision at MENCK.",
          ],

          // The step-by-step method. Shown behind a "Read the full method" button.
          method: [
            {
              title: "First-principles modelling approach",
              body: [
                "The hammer system was simplified into a 1D FEM model representing the motion of the ram, anvil, ring and pile during impact, replacing the previously used spring-damper approximation.",
                { math: String.raw`M\ddot{u} + C\dot{u} + Ku = F(t)` },
                { note: "The FEM had already been developed by MENCK, but it was not validated and showed non-physical oscillations in the solution." },
              ],
            },
            {
              title: "Key physical constraints",
              body: [
                "An FEM needs an optimum mesh and time step for the solution to converge and to be accurate. Therefore, the hammer CAD parts were created from 2D drawings in PTC Creo, and an ANSYS static structural analysis was performed on them.",
                "Due to axial symmetry, all components were converted to 2D axisymmetric surface profiles for ANSYS. This reduced the element count by about 95% compared with full 3D while preserving all behaviour relevant to axial impact loading.",
                { heading: "Mesh convergence via energy conservation" },
                { math: String.raw`E_{total} = KE + SE + E_{other}` },
                { list: ["Mesh sweep identified a 120 mm element size", "Energy error &lt; 0.01%"] },
                { heading: "Time step via the CFL condition" },
                "The stress wave speed governs the time-step selection:",
                { math: String.raw`t_{crt} = f \cdot \frac{l}{C_s} = 1 \cdot \frac{0.12}{\sqrt{2.1 \times 10^{11} / 7850}} = 0.023201\ \text{ms}` },
                { note: "f = scaling factor, l = element length (120 mm), C<sub>s</sub> = √(E/ρ) = wave speed, E = 2.1 × 10<sup>11</sup> Pa (Young's modulus), ρ = 7850 kg/m³ (material density)" },
                { list: [
                  "Element length: 120 mm",
                  "Selected time step: 0.02 ms (Δt &lt; t<sub>crt</sub>)",
                  "Ensures accurate wave resolution without numerical instability",
                ] },
              ],
            },
            {
              title: "Preprocessing",
              body: [
                "Before the numerical calculation, the preprocessing inputs are defined. The stiffness matrix K is formed from the stiffness of all parts of the hammer (ram, anvil, ring and pile) using classical axial stress theory:",
                { math: String.raw`k = \frac{E \cdot A}{l}` },
                "Classical axial stiffness equations were invalid because the component diameter was significantly larger than its height, causing lateral deformation effects. Therefore, stiffness was extracted directly using nonlinear FEA with representative impact magnitudes, where the relative displacement removes pile compliance:",
                { math: String.raw`k = \frac{\max F}{x_{top}^{Anvil/Ring} - x_{top}^{Pile}}` },
                "This avoided the systematic overestimation that occurs with k = EA/L. All component stiffnesses were then assembled into the stiffness matrix.",
              ],
            },
            {
              title: "Boundary conditions",
              body: [
                { list: [
                  "Velocity of the ram: v<sub>1</sub> = −6.3 m/s",
                  "Total force on the system: F<sub>tmp</sub> = soil force − hydraulic pressure force + friction force",
                  "Initial static displacement due to gravity: u<sub>1</sub> = K<sup>−1</sup>·M·g",
                ] },
              ],
            },
            {
              title: "Equation of motion with the generalized-alpha method",
              body: [
                "A numerically stable implicit time-integration scheme (generalized-alpha method) was implemented to eliminate the non-physical oscillations of the previous solver while preserving the physical impact response.",
                { math: String.raw`\begin{aligned} &M(1.818\,a - 0.818\,a_n) + C(0.909\,V_2\,a + 0.909\,v_{tmp} + 0.091\,v_n) \\ &+ K(0.909\,U_2\,a + 0.909\,u_{tmp} + 0.091\,u_n) = F_{tmp} \end{aligned}` },
                "The method solves displacement, velocity and acceleration at every time step:",
                { flow: [
                    "Calculate the equation terms from the previous time-step values",
                    "Solve for the current time-step acceleration (<i>a</i> in the equation)",
                    "Using <i>a</i>, update the velocity, acceleration and displacement of the current time step",
                    "Update the contact forces using the resulting nodal displacements at that time step",
                  ],
                  start: "Start from time t<sub>2</sub>, t<sub>3</sub>, … t<sub>end</sub>",
                  loop: "Repeat for the next time step until t<sub>end</sub>",
                  caption: "Generalized-alpha algorithm: current dynamics and kinematics are calculated from previous and current time values",
                },
              ],
            },
            {
              title: "Post-processing and key results",
              body: [
                "The simulation computed impact forces, structural response, stress propagation and energy transfer throughout the hammer system.",
                { list: [
                  "Peak compressive stress: <b>−137.95 MPa</b>",
                  "Occurs at about 12 ms (stress wave arrival at the pile tip)",
                  "Below the steel yield limit (350–460 MPa)",
                ] },
                "Structural integrity was confirmed under maximum impact loading.",
              ],
            },
            {
              title: "Validation against high-fidelity FEM",
              body: [
                "The 1D FEM model was validated against full 2D axisymmetric ANSYS transient simulations across multiple hammer configurations.",
                { numbered: [
                  "Energy evolution: strong correlation",
                  "Kinematics: near-identical motion response",
                  "Contact forces and stresses: consistent axial trends (2D includes additional shear effects)",
                ] },
                "The legacy spring-damper model showed an impact force error of 74–81% and a displacement error of 400–820%. This demonstrates that empirical contact modelling is not physically valid for impact wave propagation systems.",
              ],
            },
            {
              title: "Engineering impact",
              body: [
                "The validated physics-based model was integrated into a MATLAB/Simulink hydraulic simulation, replacing the empirical hard-stop model F = k·x + c·v with the FEM formulation.",
                { numbered: [
                  "Physically accurate impact force prediction",
                  "Elimination of artificial rebound and double-impact artefacts",
                  "Improved coupling between hydraulic and structural domains",
                  "Realistic system-level dynamic behaviour",
                ] },
              ],
            },
            {
              title: "Design recommendations",
              body: [
                { list: [
                  "Any change to anvil or ring geometry requires recalculating stiffness.",
                  "Switch valves only after the ram has fully rebounded, to avoid overload.",
                  "At high MNRU blow rates, adjust the reversal point to prevent damage.",
                  "Pile head safety factor must be ≥ 2.54; recheck above about 8,000 kJ.",
                  "Optimise the anvil/ring contact to improve energy transfer efficiency.",
                ] },
              ],
            },
            {
              title: "Object-oriented layout in a System object",
              body: [
                "After the 1D FEM was validated against ANSYS, it was integrated into Simulink through co-simulation. " +
                "A System object is a special Simulink block for writing MATLAB scripts in OOP format. It is used to study or simulate the dynamic behaviour of mechanical and embedded systems through co-simulation. " +
                "A typical layout has a class definition, properties, methods and functions:",
                { lang: "MATLAB", code:
`classdef untitled < matlab.System
    % untitled Add summary here
    %
    % This template includes the minimum set of functions required
    % to define a System object.

    % Public, tunable properties
    properties
    end

    % Pre-computed constants or internal states
    properties (Access = private)
    end

    methods (Access = protected)
        function setupImpl(obj)
            % Perform one-time calculations, such as computing constants
        end

        function y = stepImpl(obj,u)
            % Implement algorithm. Calculate y as a function of input u
            % and internal states.
            y = u;
        end

        function resetImpl(obj)
            % Initialize / reset internal properties
        end
    end
end` },
              ],
            },
            {
              title: "Co-simulation",
              body: [
                "A represents Simulink and B the OOP MATLAB (System object) algorithm. Data is exchanged at every time step, T<sub>0</sub>, T<sub>1</sub> … T<sub>end</sub>.",
                { list: [
                  "Combines different simulations",
                  "Models with individual solvers",
                  "Each solver (A, B) runs its own time steps",
                  "Data exchange keeps the results synchronised and accurate",
                  "Expands tool capabilities",
                  "<b>Co-simulation achieved through a MATLAB System object</b>",
                ] },
                { image: { src: "images/co-simulation-scheme.png", caption: "Co-simulation scheme: Simulink (A) and the System object (B) exchange data at every time step" } },
              ],
            },
            {
              title: "Simulink integration",
              body: [
                "The Simulink hydraulic and mechanical circuits pass their data to the OOP block and take its output, the impact force F, for further computation.",
                { image: { src: "images/simulink-oop-block.png", caption: "Mechanical, control and hydraulic Simulink circuits connected to the OOP block" } },
              ],
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------
       SECTION 2: CAD
       ------------------------------------------------------------------ */
    {
      id: "cad",
      title: "CAD",
      intro: [
        "A selection of my CAD projects. Most 3D models and technical drawings were created in Creo Parametric. My Bachelor's project was modelled in SolidWorks.",
      ],
      skills: [
        "<b>Software:</b> PTC Creo Parametric, AutoCAD, CATIA, SolidWorks",
        "<b>Surface modelling:</b> for aerodynamic freeform surfaces",
        "<b>Extrude, revolve, pattern, mirror:</b> for standard and repeated geometry",
        "<b>Assembly constraints:</b> for functional, motion-capable assemblies",
        "<b>Sheet metal design:</b> wall, bend, flat pattern (unfold)",
        "<b>Technical drawings:</b> dimensioning per ISO 2768",
      ],
      projects: [
        {
          id: "jet-engine",
          short: "Turbine engine (jet engine)",
          software: "Creo Parametric",
          title: "Turbine engine (jet engine)",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Assembly with cross-sections"],
          ],
          images: [
            { src: "images/jet-engine-section.jpg", caption: "Cross-section with compressor, combustion chamber and turbine", wide: true },
            { src: "images/jet-engine-iso.jpg", caption: "Fan and nacelle" },
            { src: "images/jet-engine-core.png", caption: "Engine core without nacelle" },
            { src: "images/jet-engine-core-section.jpg", caption: "Core cross-section" },
            { src: "images/jet-engine-wireframe.png", caption: "Wireframe view" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Surface modelling:</b> nacelle and blade profiles, for aerodynamic curved geometry",
              "<b>Revolve:</b> casing and shaft, both rotationally symmetric",
              "<b>Circular pattern:</b> compressor and turbine blades, for exact repetition around the axis",
              "<b>Assembly constraints:</b> concentric/coincident, for correct alignment of compressor, combustion chamber and turbine",
            ] },
            { heading: "Cross-section colour code" },
            { legend: [
              { color: "#b8282e", label: "Red", text: "compressor (compresses the air)" },
              { color: "#e3922f", label: "Yellow/orange", text: "combustion chamber (combustion)" },
              { color: "#2430b8", label: "Blue", text: "turbine (drives compressor and fan)" },
              { color: "#9ea3a9", label: "Grey", text: "fixed components (fan, nacelle, casing)" },
            ] },
          ],
        },
        {
          id: "ic-engine",
          short: "Internal combustion engine",
          software: "Creo Parametric",
          title: "Internal combustion engine",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Assembly"],
          ],
          images: [
            { src: "images/ic-engine.jpg", caption: "Piston, connecting rod, crankshaft and gear train" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Extrude and revolve:</b> piston and cylinder, cylindrical base geometry",
              "<b>Draft:</b> crankcase, designed as a cast component",
              "<b>Circular pattern:</b> gears, for even tooth spacing",
              "<b>Assembly constraints:</b> piston, connecting rod, crankshaft, for correct motion kinematics",
            ] },
          ],
        },
        {
          id: "robotic-gripper",
          short: "Robotic gripper",
          software: "Creo Parametric",
          title: "Robotic gripper (robotic arm)",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Assembly with exploded view"],
          ],
          images: [
            { src: "images/gripper-assembly.jpg", caption: "Assembled gripper" },
            { src: "images/gripper-exploded.jpg", caption: "Exploded view showing the drive mechanism" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Mirror:</b> two gripper jaws, for symmetric construction",
              "<b>Assembly constraints (revolute joint):</b> for the clamping motion",
              "<b>Exploded view:</b> shows the internal drive mechanism and all individual parts",
            ] },
          ],
        },
        {
          id: "sheet-metal",
          short: "Sheet metal bracket and drawing",
          software: "Creo Parametric",
          title: "Sheet metal part",
          facts: [
            ["Software", "PTC Creo Parametric"],
            ["Type", "Sheet metal part with technical drawing"],
          ],
          images: [
            { src: "images/sheet-metal-bracket.jpg", caption: "Sheet metal bracket" },
            { src: "images/sheet-metal-drawing.png", caption: "Technical drawing: flat pattern and profile view with overall size, hole pattern, bend radii and angles", wide: true },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Sheet metal features (wall, bend):</b> bracket designed in Creo",
              "<b>Flat pattern:</b> calculated automatically, forming the basis for the manufacturing drawing",
              "<b>Technical drawing (Creo):</b> real dimensioning, including overall size, hole pattern, bend radii and angles",
            ] },
          ],
        },
        {
          id: "weed-removal",
          short: "Weed removal machine (Bachelor's thesis)",
          software: "SolidWorks",
          title: "Weed removal machine (Bachelor's thesis)",
          facts: [
            ["Software", "SolidWorks"],
            ["Type", "Assembly, Bachelor's thesis"],
          ],
          images: [
            { src: "images/weed-removal-machine.jpg", caption: "Weed removal machine assembly" },
          ],
          body: [
            { heading: "Approach" },
            { list: [
              "<b>Extrude:</b> frame as the base structure",
              "<b>Revolve:</b> handle, cylindrical geometry",
              "<b>Mirror and pattern:</b> working elements arranged symmetrically",
              "<b>Assembly constraints:</b> all components connected into one functional assembly",
            ] },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------
       SECTION 3: BUILD PROJECTS
       ------------------------------------------------------------------ */
    {
      id: "build",
      title: "Build projects",
      intro: [],
      projects: [
        {
          id: "rc-flying-wing",
          short: "RC flying wing",
          software: "Hand-built",
          thumb: "images/rc-wing-field.jpg",
          title: "Radio-controlled flying wing",
          subtitle: "Tailless swept wing built at the RC Delta Wing Aircraft workshop, with winglets, elevons and an electric pusher motor",
          facts: [
            ["Type", "Tailless swept flying wing"],
            ["Material", "Corrugated polypropylene sheet"],
            ["Propulsion", "Brushless motor, pusher layout"],
            ["Control", "2 elevons for pitch and roll"],
            ["Workshop", "RC Delta Wing Aircraft, SRKR College of Engineering, Bhimavaram"],
            ["Date", "29–30 January 2019"],
            ["Span (estimated)", "≈ 1.0 m"],
          ],
          summary: [
            "A radio-controlled flying wing that I built in a team during a two-day RC Delta Wing Aircraft workshop at SRKR College of Engineering, Bhimavaram, in January 2019. " +
            "The workshop was organised by SANKETA'19 (SRKR College of Engineering) and Anvira Edustation, Mumbai. " +
            "The aircraft has no tail: the swept wing, the winglets at the tips and two elevons give it stability and control. " +
            "The airframe is cut from corrugated polypropylene sheet, and an electric motor at the trailing edge pushes it forward.",
            // Add here if you like: what you did yourself and how it flew.
          ],
          images: [
            { src: "images/rc-wing-field.jpg", caption: "The finished flying wing on the field" },
            { src: "images/rc-wing-electronics.jpg", caption: "Setting up the electronics with the transmitter: battery, ESC, receiver, two elevon servos and the pusher motor" },
            { src: "images/rc-certificate.jpg", caption: "Certificate of participation, RC Delta Wing Aircraft workshop, 29–30 January 2019 (certificate number and signature blurred)" },
          ],
          body: [
            { image: { src: "images/flying-wing-planform.svg", caption: "Top view with the estimated neutral point and balance point. Dimensions estimated from the photos." } },
            { heading: "How it stays stable without a tail" },
            { list: [
              "<b>Pitch:</b> a normal aircraft uses its tailplane for pitch stability. A flying wing gets it from the position of its centre of gravity (CG), which must sit ahead of the neutral point. Because the wing is swept back, the wing tips lie behind the CG and work like a small tailplane. Flying wings are normally flown with the elevons trimmed slightly up (reflex) to balance the nose-down moment of the wing.",
              "<b>Yaw:</b> there is no fin, so the winglets act as vertical stabilisers. On a swept wing they sit well behind the CG, so they have a long lever arm and turn the nose back into the airflow after a disturbance.",
              "<b>Roll:</b> sweep has a stabilising effect similar to dihedral. In a sideslip the leading wing meets the air more directly, produces more lift and rolls the aircraft back towards level.",
              "<b>Control:</b> each elevon has its own servo. Both moving together change pitch, and moving in opposite directions they roll the aircraft. The transmitter mixes the two commands (elevon mixing).",
              "<b>Pusher motor:</b> the motor sits at the centre of the trailing edge. The wing gets clean air at the front, and the motor and propeller are protected at the back in a nose-first landing.",
            ] },
            { heading: "Materials and build" },
            { list: [
              "<b>Corrugated polypropylene sheet:</b> cheap, tough and waterproof, and easy to cut, score and fold. The flutes run along the span, which stiffens the wing in bending.",
              "<b>Leading edge:</b> covered with tape to protect it against knocks.",
              "<b>Winglets:</b> cut from the same sheet using the flat pattern below. The 180 mm root edge matches the wing-tip chord.",
              "<b>Electronics:</b> brushless outrunner motor on a wooden mount, electronic speed controller (ESC), LiPo battery, receiver, two micro servos with pushrods and control horns, and a radio transmitter.",
            ] },
            { image: { src: "images/winglet-drawing.svg", caption: "Winglet flat pattern, redrawn from the original hand sketch (mm)" } },
            { heading: "Estimated design data" },
            { note: "No measurements were recorded during the workshop. These values are reconstructed from the photos, using the 180 mm winglet root (equal to the tip chord) as the scale, and typical masses for the parts used." },
            { table: [
              ["Wingspan", "≈ 1.0 m"],
              ["Chord (constant along the span)", "≈ 180 mm"],
              ["Leading-edge sweep", "≈ 23°"],
              ["Wing area", "≈ 0.18 m²"],
              ["Aspect ratio", "≈ 5.6"],
              ["All-up mass", "≈ 0.5 kg"],
              ["Wing loading", "≈ 28 g/dm²"],
              ["Neutral point", "≈ 151 mm behind the nose"],
              ["Balance point (CG)", "≈ 133–142 mm behind the nose (5–10% static margin)"],
              ["Stall speed", "≈ 7.5–8 m/s"],
            ] },
          ],
          methodLabel: "Show the calculations",
          methodCloseLabel: "Hide the calculations",
          method: [
            {
              title: "Geometry from the photos",
              body: [
                "The winglet root edge is 180 mm long and is cut to fit the wing tip, so the tip chord is 180 mm. In the top-view photos the chord stays almost constant along the span, and the span is about 5.5 chord lengths, which gives a span of about 1.0 m. The angle between the two leading edges gives a sweep of about 23°.",
                { math: String.raw`S = b \cdot c = 1.0 \times 0.18 = 0.18\ \text{m}^2 \qquad AR = \frac{b^2}{S} = \frac{1.0^2}{0.18} \approx 5.6` },
              ],
            },
            {
              title: "Mean aerodynamic chord (MAC)",
              body: [
                "For a constant-chord swept wing, the MAC equals the chord (180 mm) and lies halfway along each half-span, at y = b/4 = 250 mm. Because of the sweep, its leading edge sits behind the nose by:",
                { math: String.raw`x_{MAC} = \frac{b}{4}\tan\Lambda = 250 \cdot \tan 23^\circ \approx 106\ \text{mm}` },
              ],
            },
            {
              title: "Neutral point",
              body: [
                "The aerodynamic centre lies at about 25% of the MAC. For a wing without a tail, this is the neutral point of the whole aircraft:",
                { math: String.raw`x_{NP} = x_{MAC} + 0.25\,c = 106 + 45 \approx 151\ \text{mm}` },
              ],
            },
            {
              title: "Balance point and static margin",
              body: [
                "A static margin (SM) of 5–10% of the MAC is a common starting point for a flying wing:",
                { math: String.raw`x_{CG} = x_{NP} - SM \cdot c = 151 - (0.05 \ldots 0.10) \cdot 180 \approx 133 \ldots 142\ \text{mm}` },
                { list: [
                  "CG further forward: more stable, but needs more up-elevon and lands faster.",
                  "CG closer to the neutral point: more agile, but less forgiving.",
                  "CG behind the neutral point: unstable in pitch and very hard to fly.",
                ] },
              ],
            },
            {
              title: "Mass, wing loading and stall speed",
              body: [
                "Estimated mass from typical parts: airframe about 130 g, battery 110–180 g, motor 50–70 g, ESC about 30 g, receiver and two micro servos about 30 g, wiring, pushrods and tape about 50 g. That gives about 0.45–0.5 kg; the calculations use 0.5 kg.",
                { math: String.raw`\frac{W}{S} = \frac{0.5\ \text{kg}}{0.18\ \text{m}^2} \approx 2.8\ \text{kg/m}^2 = 28\ \text{g/dm}^2` },
                "With a maximum lift coefficient of about 0.7–0.8 for this simple wing section:",
                { math: String.raw`V_s = \sqrt{\frac{2\,m\,g}{\rho\,S\,C_{L,max}}} = \sqrt{\frac{2 \cdot 0.5 \cdot 9.81}{1.225 \cdot 0.18 \cdot 0.8}} \approx 7.5\ \text{m/s}` },
                { note: "With C<sub>L,max</sub> = 0.7 the stall speed rises to about 8 m/s (about 29 km/h)." },
              ],
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------
       SECTION 4: EDUCATION
       Each { ... } is one degree. Copy a block to add one, delete to remove.
       ------------------------------------------------------------------ */
    {
      id: "education",
      title: "Education",
      entries: [
        {
          dates: "",   // e.g. "2023 – 2025"
          title: "M.Eng. Renewable Energy Systems",
          place: "Hochschule Nordhausen, Germany",
          body: [
            "Master's thesis at MENCK GmbH: <a href=\"#offshore-hammer\">Contact mechanics and structural dynamics of the impulse offshore hammer</a>",
          ],
        },
        {
          dates: "",   // e.g. "2016 – 2020"
          title: "B.Eng. Mechanical Engineering",
          place: "JNTU Kakinada, India",
          body: [
            "Bachelor's thesis: <a href=\"#weed-removal\">Weed removal machine</a>",
          ],
        },
      ],
    },
  ],
};
