// ── Month 7: Quantum Computing Deep Dive ──
const MONTH7 = [
  {
    date:"Week 25 (Oct 1-7)", title:"Quantum Circuit Optimization & Transpilation",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"How quantum circuits are optimized for real hardware",
       links:[
         {name:"Qiskit: Circuit Optimization (10 min)",url:"https://www.youtube.com/results?search_query=qiskit+circuit+optimization+transpilation"},
         {name:"IBM: Quantum Hardware Constraints (8 min)",url:"https://www.youtube.com/results?search_query=ibm+quantum+hardware+constraints+connectivity"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Transpilation, gate decomposition, qubit connectivity, circuit depth, T-gate count",
       links:[
         {name:"Qiskit: Transpiler Guide",url:"https://docs.quantum.ibm.com/api/qiskit/transpiler"},
         {name:"Qiskit: Optimization Levels",url:"https://learning.quantum.ibm.com/tutorial/submit-transpiled-circuits"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Transpile circuits for IBM hardware. Compare optimization levels 0-3.",
       links:[{name:"IBM Quantum Lab",url:"https://quantum.ibm.com/"}]}
    ],
    questions:["Why can't you run any circuit directly on quantum hardware?","What is transpilation?","What is circuit depth and why minimize it?","How does qubit connectivity affect circuit design?"]
  },
  {
    date:"Week 26 (Oct 8-14)", title:"Quantum Simulation: Simulating Nature",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Simulating physics with quantum computers",
       links:[
         {name:"IBM: Quantum Simulation Explained (12 min)",url:"https://www.youtube.com/results?search_query=ibm+quantum+simulation+explained"},
         {name:"Qiskit: Hamiltonian Simulation (10 min)",url:"https://www.youtube.com/results?search_query=qiskit+hamiltonian+simulation+tutorial"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Hamiltonian evolution, Trotter-Suzuki decomposition, simulating spin chains, Ising model",
       links:[
         {name:"Qiskit: Simulation Tutorials",url:"https://learning.quantum.ibm.com/catalog/tutorials"},
         {name:"Brilliant.org: Quantum Simulation",url:"https://brilliant.org/wiki/quantum-simulation/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Simulate a 2-qubit Ising model in Qiskit. Observe phase transitions.",
       links:[{name:"Qiskit Dynamics",url:"https://qiskit-community.github.io/qiskit-dynamics/"}]}
    ],
    questions:["What is a Hamiltonian and why is it central to quantum simulation?","Explain Trotter decomposition simply.","What is the Ising model?","Why are quantum computers naturally good at simulating quantum systems?"]
  },
  {
    date:"Week 27 (Oct 15-21)", title:"Quantum Networking & Quantum Internet",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"The quantum internet",
       links:[
         {name:"PBS Space Time: Quantum Internet (12 min)",url:"https://www.youtube.com/results?search_query=pbs+space+time+quantum+internet"},
         {name:"Kurzgesagt: Quantum Computers & Internet (10 min)",url:"https://www.youtube.com/results?search_query=kurzgesagt+quantum+internet"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Quantum repeaters, quantum memory, entanglement distribution, QKD networks, quantum internet layers",
       links:[
         {name:"Quantum Internet Alliance",url:"https://quantum-internet.team/"},
         {name:"ArXiv: Quantum Internet Roadmap",url:"https://arxiv.org/abs/1808.03092"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Simulate BB84 QKD protocol in Python. Detect eavesdropping.",
       links:[{name:"BB84 Python Implementation (GitHub)",url:"https://github.com/search?q=bb84+python+simulation"}]}
    ],
    questions:["What are the layers of a quantum internet?","How do quantum repeaters work?","Why can't we just copy quantum states to send them?","What real-world QKD networks exist today?"]
  },
  {
    date:"Week 28 (Oct 22-28)", title:"Quantum Machine Learning Deep Dive",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"QML algorithms and applications",
       links:[
         {name:"PennyLane: QML Explained (12 min)",url:"https://www.youtube.com/results?search_query=pennylane+quantum+machine+learning+explained"},
         {name:"Qiskit: Quantum Neural Networks (10 min)",url:"https://www.youtube.com/results?search_query=qiskit+quantum+neural+network+tutorial"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Quantum neural networks, quantum kernels, barren plateaus, quantum advantage for ML, QSVM",
       links:[
         {name:"PennyLane: QML Demos",url:"https://pennylane.ai/qml/demos/"},
         {name:"Qiskit Machine Learning",url:"https://qiskit-community.github.io/qiskit-machine-learning/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Build a quantum classifier using PennyLane. Compare with classical ML.",
       links:[{name:"PennyLane: Variational Classifier",url:"https://pennylane.ai/qml/demos/tutorial_variational_classifier/"}]}
    ],
    questions:["What is a quantum neural network?","What are barren plateaus and why are they a problem?","When might quantum ML outperform classical ML?","What is a quantum kernel method?"]
  }
];

// ── Month 8: Quantum Physics Advanced ──
const MONTH8 = [
  {
    date:"Week 29 (Oct 29 - Nov 4)", title:"Quantum Mechanics: The Schrödinger Equation",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"The most important equation in quantum physics",
       links:[
         {name:"3Blue1Brown: Schrödinger Equation (15 min)",url:"https://www.youtube.com/results?search_query=3blue1brown+schrodinger+equation"},
         {name:"Professor Dave: Schrödinger Equation (12 min)",url:"https://www.youtube.com/results?search_query=professor+dave+schrodinger+equation"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Time-dependent & time-independent Schrödinger equation, particle in a box, harmonic oscillator",
       links:[
         {name:"Khan Academy: Schrödinger Equation",url:"https://www.khanacademy.org/science/physics/quantum-physics"},
         {name:"MIT OCW: Quantum Physics I (free)",url:"https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Numerically solve the Schrödinger equation for a particle in a box using Python",
       links:[{name:"Computational Physics with Python",url:"https://github.com/search?q=schrodinger+equation+python+numerical"}]}
    ],
    questions:["What does the Schrödinger equation describe?","What is a particle in a box? What are its energy levels?","What is the difference between time-dependent and time-independent forms?","Why are the solutions called 'stationary states'?"]
  },
  {
    date:"Week 30 (Nov 5-11)", title:"Quantum Mechanics: Angular Momentum & Hydrogen Atom",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Solving the hydrogen atom",
       links:[
         {name:"Professor Dave: Hydrogen Atom QM (12 min)",url:"https://www.youtube.com/results?search_query=professor+dave+hydrogen+atom+quantum+mechanics"},
         {name:"PBS Space Time: Orbitals Explained (10 min)",url:"https://www.youtube.com/results?search_query=pbs+space+time+atomic+orbitals"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Angular momentum quantization, spherical harmonics, hydrogen wave functions, orbital shapes",
       links:[
         {name:"MIT OCW: Hydrogen Atom",url:"https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"},
         {name:"PhET: Hydrogen Atom Simulation",url:"https://phet.colorado.edu/en/simulations/hydrogen-atom"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Visualize hydrogen atom orbitals (s, p, d) in 3D using Python + matplotlib",
       links:[{name:"3D Orbital Visualization (GitHub)",url:"https://github.com/search?q=hydrogen+orbital+visualization+python"}]}
    ],
    questions:["What quantum numbers describe the hydrogen atom?","What do s, p, d, f orbitals look like?","Why is angular momentum quantized?","How does the hydrogen solution extend to other atoms?"]
  },
  {
    date:"Week 31 (Nov 12-18)", title:"Quantum Entanglement: Bell Tests & Foundations",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Bell's theorem and the nature of reality",
       links:[
         {name:"Veritasium: Bell's Theorem (15 min)",url:"https://www.youtube.com/watch?v=ZuvK-od647c"},
         {name:"PBS Space Time: Bell Inequality (12 min)",url:"https://www.youtube.com/results?search_query=pbs+space+time+bell+inequality"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Bell inequalities, CHSH inequality, loophole-free Bell tests, interpretations of QM",
       links:[
         {name:"Brilliant.org: Bell's Theorem",url:"https://brilliant.org/wiki/bells-theorem/"},
         {name:"Nobel Prize 2022: Entanglement Experiments",url:"https://www.nobelprize.org/prizes/physics/2022/summary/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Simulate a Bell test in Qiskit. Verify CHSH inequality violation.",
       links:[{name:"Qiskit: Bell Inequality Tutorial",url:"https://learning.quantum.ibm.com/tutorial/chsh-inequality"}]}
    ],
    questions:["What is Bell's inequality?","What does violating Bell's inequality prove?","What are the main interpretations of quantum mechanics?","Why did the 2022 Nobel Prize go to Bell test experiments?"]
  },
  {
    date:"Week 32 (Nov 19-25)", title:"Quantum Computing: Error Correction Deep Dive",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"How we'll build fault-tolerant quantum computers",
       links:[
         {name:"IBM: Surface Codes Explained (12 min)",url:"https://www.youtube.com/results?search_query=ibm+surface+code+quantum+error+correction"},
         {name:"Google: Quantum Error Correction Milestone (10 min)",url:"https://www.youtube.com/results?search_query=google+quantum+error+correction+2024"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Surface codes, logical qubits, fault-tolerant gates, threshold theorem, magic state distillation",
       links:[
         {name:"Qiskit: Error Correction Course",url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information"},
         {name:"Google Quantum AI: Error Correction",url:"https://quantumai.google/research/error-correction"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Implement the Steane code (7-qubit error correction) in Qiskit",
       links:[{name:"Qiskit: QEC Tutorials",url:"https://learning.quantum.ibm.com/catalog/tutorials"}]}
    ],
    questions:["What is a surface code?","How many physical qubits per logical qubit?","What is the threshold theorem?","What is Google's recent error correction milestone?"]
  }
];

// ── Month 9: Capstone & Certification ──
const MONTH9 = [
  {
    date:"Week 33 (Nov 26 - Dec 2)", title:"Quantum Computing Industry & Applications",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"State of quantum computing in 2026",
       links:[
         {name:"IBM: Quantum Roadmap Update",url:"https://www.youtube.com/results?search_query=ibm+quantum+roadmap+2025+2026"},
         {name:"Google Quantum AI: Latest Results",url:"https://www.youtube.com/results?search_query=google+quantum+ai+latest+2025"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Industry landscape, quantum startups, applications timeline, quantum-safe migration, career paths",
       links:[
         {name:"Quantum Computing Report",url:"https://quantumcomputingreport.com/"},
         {name:"McKinsey: Quantum Technology Monitor",url:"https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/quantum-technology-sees-record-investments-progress-on-talent-gap"}
       ]},
      {t:"0:45-1:00",type:"📝 Research",content:"Pick a quantum application area and write a 1-page summary of its potential",links:[]}
    ],
    questions:["What are the top 3 near-term applications of quantum computing?","Which companies are leading in quantum hardware?","What is quantum-safe cryptography migration?","What quantum computing career interests you most?"]
  },
  {
    date:"Week 34 (Dec 3-9)", title:"Capstone Project: Design & Build",
    blocks:[
      {t:"0:00-0:30",type:"🛠️ Build",content:"Choose and start your capstone project combining physics + computing",
       links:[
         {name:"Qiskit Community Projects",url:"https://github.com/qiskit-community"},
         {name:"PennyLane Demos for Inspiration",url:"https://pennylane.ai/qml/demos/"},
         {name:"Quantum Open Source Foundation",url:"https://qosf.org/"}
       ]},
      {t:"0:30-1:00",type:"📝 Document",content:"Write project proposal: problem, quantum concepts, implementation plan, expected results",links:[]}
    ],
    questions:["What quantum physics concept does your project demonstrate?","What quantum computing technique does it use?","How would you explain your project to a non-physicist?","What's the hardest part of your project?"]
  },
  {
    date:"Week 35 (Dec 10-16)", title:"Capstone Project: Complete & Present",
    blocks:[
      {t:"0:00-0:30",type:"🛠️ Build",content:"Complete your capstone project. Test, debug, polish.",
       links:[{name:"GitHub: Create a Repository",url:"https://docs.github.com/en/get-started/quickstart/create-a-repo"}]},
      {t:"0:30-1:00",type:"📝 Present",content:"Write final report + create a 5-minute presentation. Record yourself presenting.",links:[]}
    ],
    questions:["Present your project in 5 minutes.","What did you learn that surprised you?","If you had 3 more months, what would you add?","How does your project connect quantum physics to quantum computing?"]
  },
  {
    date:"Week 36 (Dec 17-23)", title:"🎓 Certification & Celebration!",
    blocks:[
      {t:"0:00-0:30",type:"🎓 Certify",content:"Take your chosen certification exam",
       links:[
         {name:"IBM Quantum Learning: Earn Badges (free)",url:"https://learning.quantum.ibm.com/"},
         {name:"Coursera: Quantum Computing (certificate)",url:"https://www.coursera.org/learn/quantum-computing-algorithms"},
         {name:"edX: MITx Quantum Fundamentals (certificate)",url:"https://www.edx.org/learn/quantum-computing/massachusetts-institute-of-technology-quantum-computing-fundamentals"},
         {name:"Microsoft Quantum Katas (completion)",url:"https://quantum.microsoft.com/en-us/experience/quantum-katas"}
       ]},
      {t:"0:30-1:00",type:"🚀 Next Steps",content:"Plan your next chapter: advanced courses, competitions, research",
       links:[
         {name:"Qiskit Global Summer School (annual, free)",url:"https://qiskit.org/events/summer-school/"},
         {name:"QOSF Mentorship Program",url:"https://qosf.org/qc_mentorship/"},
         {name:"MIT OCW: Quantum Physics II",url:"https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/"},
         {name:"Science Olympiad",url:"https://scioly.org/"}
       ]}
    ],
    questions:["What are you most proud of learning in 9 months?","Explain quantum physics AND computing to a friend in 3 minutes.","What area do you want to explore next?","How could quantum technology change the world in your lifetime?"]
  }
];
