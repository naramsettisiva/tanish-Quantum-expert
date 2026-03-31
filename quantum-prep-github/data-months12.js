// ── Month 1-2: Foundations ──
const MONTH1 = [
  {
    date:"Week 1 (Apr 1-7)", title:"What is Quantum Physics? + Python Warm-up",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Introduction to quantum physics",
       links:[
         {name:"Kurzgesagt: Quantum Physics Simplified (10 min)",url:"https://www.youtube.com/watch?v=JhHMJCUmq28"},
         {name:"MinutePhysics: Quantum Mechanics in 5 min",url:"https://www.youtube.com/watch?v=7u_UQG1La1o"},
         {name:"Domain of Science: Map of Quantum Physics (12 min)",url:"https://www.youtube.com/watch?v=gAFAj3pzvAA"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"History of quantum physics: Planck, Einstein, Bohr, Heisenberg, Schrödinger",
       links:[
         {name:"Khan Academy: Quantum Physics (free)",url:"https://www.khanacademy.org/science/physics/quantum-physics"},
         {name:"Brilliant.org: Quantum Mechanics (free intro)",url:"https://brilliant.org/courses/quantum-mechanics/"},
         {name:"PhET: Quantum Simulations (interactive, free)",url:"https://phet.colorado.edu/en/simulations/filter?subjects=quantum-phenomena"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Python warm-up: variables, lists, functions, numpy basics",
       links:[
         {name:"Python for Beginners (W3Schools)",url:"https://www.w3schools.com/python/"},
         {name:"NumPy Quickstart (free)",url:"https://numpy.org/doc/stable/user/quickstart.html"}
       ]}
    ],
    questions:[
      "What is a quantum? Why did Planck introduce this idea?",
      "How is quantum physics different from classical physics?",
      "What did Einstein's photoelectric effect experiment show?",
      "Why do we say light is both a wave and a particle?"
    ]
  },
  {
    date:"Week 2 (Apr 8-14)", title:"Wave-Particle Duality & Double-Slit Experiment",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"The double-slit experiment",
       links:[
         {name:"Veritasium: Double Slit Experiment (10 min)",url:"https://www.youtube.com/watch?v=WIyTZDHuarQ"},
         {name:"3Blue1Brown: Some Light Quantum Mechanics (15 min)",url:"https://www.youtube.com/watch?v=MzRCDLre1b4"},
         {name:"PBS Space Time: Double Slit (12 min)",url:"https://www.youtube.com/watch?v=p-MNSLsjjdo"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Wave-particle duality, de Broglie wavelength, interference patterns",
       links:[
         {name:"Khan Academy: Wave-Particle Duality",url:"https://www.khanacademy.org/science/physics/quantum-physics/photons/v/photon-energy"},
         {name:"PhET: Wave Interference Simulation",url:"https://phet.colorado.edu/en/simulations/wave-interference"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Python: Plot a wave using matplotlib, simulate interference",
       links:[
         {name:"Matplotlib Tutorial (free)",url:"https://matplotlib.org/stable/tutorials/introductory/pyplot.html"}
       ]}
    ],
    questions:[
      "What happens in the double-slit experiment when you observe which slit the particle goes through?",
      "What is de Broglie's wavelength formula? Calculate the wavelength of a baseball vs an electron.",
      "Why don't we see wave behavior in everyday objects?",
      "What is an interference pattern and why does it matter?"
    ]
  },
  {
    date:"Week 3 (Apr 15-21)", title:"Energy Levels, Photons & the Bohr Model",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Atomic structure and energy levels",
       links:[
         {name:"Professor Dave: Bohr Model (10 min)",url:"https://www.youtube.com/watch?v=IE-jOuSLmIc"},
         {name:"Kurzgesagt: What is Light? (8 min)",url:"https://www.youtube.com/watch?v=IXxZRZxafEQ"},
         {name:"PhET: Hydrogen Atom Simulation",url:"https://phet.colorado.edu/en/simulations/hydrogen-atom"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"E = hf, photon energy, emission/absorption spectra, Bohr model",
       links:[
         {name:"Khan Academy: Bohr Model",url:"https://www.khanacademy.org/science/physics/quantum-physics/atoms-and-electrons/v/bohr-model-of-the-hydrogen-atom"},
         {name:"Brilliant.org: Atomic Structure",url:"https://brilliant.org/wiki/bohr-model/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Calculate photon energies and wavelengths in Python",
       links:[{name:"SciPy Constants (free)",url:"https://docs.scipy.org/doc/scipy/reference/constants.html"}]}
    ],
    questions:[
      "What is E = hf? Calculate the energy of a red photon (f = 4.3 × 10¹⁴ Hz).",
      "Why do different elements produce different colored light?",
      "What are the limitations of the Bohr model?",
      "What happens when an electron jumps from a higher to lower energy level?"
    ]
  },
  {
    date:"Week 4 (Apr 22-28)", title:"Heisenberg Uncertainty & Schrödinger's Equation (Intro)",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Uncertainty principle and wave functions",
       links:[
         {name:"Veritasium: Uncertainty Principle (10 min)",url:"https://www.youtube.com/watch?v=TQKELOE9eY4"},
         {name:"3Blue1Brown: Uncertainty Principle (15 min)",url:"https://www.youtube.com/watch?v=MBnnXbOM5S4"},
         {name:"PBS Space Time: Wave Functions (12 min)",url:"https://www.youtube.com/watch?v=p7bzE1E5PMY"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Δx·Δp ≥ ℏ/2, wave functions, probability interpretation, Born rule",
       links:[
         {name:"Khan Academy: Heisenberg Uncertainty",url:"https://www.khanacademy.org/science/physics/quantum-physics/quantum-numbers-and-orbitals/v/heisenberg-uncertainty-principle"},
         {name:"Brilliant.org: Wave Functions",url:"https://brilliant.org/wiki/wave-function/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Visualize wave functions and probability distributions in Python",
       links:[{name:"Quantum Wave Function Visualization (GitHub)",url:"https://github.com/search?q=quantum+wave+function+python+visualization"}]}
    ],
    questions:[
      "Explain the uncertainty principle in your own words. Why isn't it just about measurement error?",
      "What is a wave function? What does |ψ|² represent?",
      "What does it mean for a wave function to 'collapse'?",
      "Why can't we predict exactly where an electron will be?"
    ]
  }
];

const MONTH2 = [
  {
    date:"Week 5 (Apr 29 - May 5)", title:"Superposition & Quantum States",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Superposition explained",
       links:[
         {name:"MinutePhysics: Superposition (6 min)",url:"https://www.youtube.com/watch?v=7B1llCxVdkE"},
         {name:"Looking Glass Universe: Superposition (10 min)",url:"https://www.youtube.com/watch?v=lZ3bPUKo5zc"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Quantum states, Dirac notation |ψ⟩, superposition principle, measurement",
       links:[
         {name:"Qiskit Textbook: Quantum States (free)",url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information/single-systems"},
         {name:"Brilliant.org: Quantum Superposition",url:"https://brilliant.org/wiki/quantum-superposition/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Install Qiskit, create your first qubit in superposition",
       links:[
         {name:"Qiskit Installation Guide",url:"https://docs.quantum.ibm.com/start/install"},
         {name:"Qiskit: First Circuit Tutorial",url:"https://learning.quantum.ibm.com/tutorial/build-your-first-quantum-circuit"}
       ]}
    ],
    questions:[
      "What does it mean for a qubit to be in superposition?",
      "Write the state |+⟩ = (|0⟩ + |1⟩)/√2. What are the measurement probabilities?",
      "How is a qubit different from a classical bit?",
      "What happens to superposition when you measure a qubit?"
    ]
  },
  {
    date:"Week 6 (May 6-12)", title:"Quantum Entanglement",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Entanglement explained",
       links:[
         {name:"Veritasium: Quantum Entanglement (14 min)",url:"https://www.youtube.com/watch?v=ZuvK-od647c"},
         {name:"Kurzgesagt: Quantum Entanglement (10 min)",url:"https://www.youtube.com/watch?v=JFozGfxmi8A"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Bell states, EPR paradox, Bell's theorem, no-cloning theorem",
       links:[
         {name:"Qiskit Textbook: Entanglement",url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information/entanglement-in-action"},
         {name:"Khan Academy: Quantum Entanglement",url:"https://www.khanacademy.org/science/physics/quantum-physics"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Create entangled qubits in Qiskit (Bell state circuit)",
       links:[{name:"Qiskit: Entanglement Tutorial",url:"https://learning.quantum.ibm.com/tutorial/build-your-first-quantum-circuit"}]}
    ],
    questions:[
      "Explain entanglement to a friend. Why did Einstein dislike it?",
      "What is a Bell state? Write the circuit that creates one.",
      "Can entanglement be used for faster-than-light communication? Why or why not?",
      "What is the no-cloning theorem and why does it matter?"
    ]
  },
  {
    date:"Week 7 (May 13-19)", title:"Quantum Gates & Circuits",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Quantum gates explained",
       links:[
         {name:"Qiskit: Quantum Gates (10 min)",url:"https://www.youtube.com/results?search_query=qiskit+quantum+gates+tutorial+2024"},
         {name:"3Blue1Brown: Linear Algebra Essence (15 min)",url:"https://www.youtube.com/watch?v=fNk_zzaMoSs"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Pauli gates (X, Y, Z), Hadamard (H), CNOT, Toffoli, Bloch sphere",
       links:[
         {name:"Qiskit Textbook: Single Qubit Gates",url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information/single-systems"},
         {name:"Quirk: Quantum Circuit Simulator (drag & drop!)",url:"https://algassert.com/quirk"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Build circuits with X, H, CNOT gates in Qiskit. Visualize on Bloch sphere.",
       links:[{name:"Qiskit: Visualizations",url:"https://docs.quantum.ibm.com/api/qiskit/visualization"}]}
    ],
    questions:[
      "What does the X gate do? The H gate? The CNOT gate?",
      "Draw a circuit that creates the Bell state |Φ+⟩.",
      "What is the Bloch sphere? Where is |0⟩, |1⟩, and |+⟩ on it?",
      "Why must quantum gates be unitary (reversible)?"
    ]
  },
  {
    date:"Week 8 (May 20-26)", title:"Math Foundations: Linear Algebra for Quantum",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Linear algebra essentials",
       links:[
         {name:"3Blue1Brown: Essence of Linear Algebra (full playlist)",url:"https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"},
         {name:"Khan Academy: Vectors and Matrices",url:"https://www.khanacademy.org/math/linear-algebra"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Vectors, matrices, matrix multiplication, eigenvalues, complex numbers",
       links:[
         {name:"3Blue1Brown: Linear Algebra (YouTube, free)",url:"https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"},
         {name:"Brilliant.org: Linear Algebra (free intro)",url:"https://brilliant.org/courses/linear-algebra/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"NumPy: vectors, matrices, eigenvalues. Implement quantum gates as matrices.",
       links:[{name:"NumPy Linear Algebra",url:"https://numpy.org/doc/stable/reference/routines.linalg.html"}]}
    ],
    questions:[
      "Multiply the Hadamard matrix by the vector |0⟩. What do you get?",
      "What is an eigenvalue? Why does it matter in quantum mechanics?",
      "What is a complex number? What is |3 + 4i|?",
      "Why are matrices the natural language for quantum gates?"
    ]
  }
];
