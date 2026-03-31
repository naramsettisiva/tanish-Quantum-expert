// ── Month 3-4: Quantum Computing ──
const MONTH3 = [
  {
    date:"Week 9 (May 27 - Jun 2)", title:"Quantum Algorithms: Deutsch-Jozsa",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"First quantum algorithm",
       links:[
         {name:"Qiskit: Deutsch-Jozsa Algorithm (12 min)",url:"https://www.youtube.com/results?search_query=qiskit+deutsch+jozsa+algorithm+explained"},
         {name:"Looking Glass Universe: Quantum Algorithms (10 min)",url:"https://www.youtube.com/results?search_query=looking+glass+universe+quantum+algorithms"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Oracle functions, Deutsch-Jozsa algorithm, quantum parallelism, quantum speedup",
       links:[
         {name:"Qiskit Textbook: Deutsch-Jozsa",url:"https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms"},
         {name:"Quirk: Build Deutsch-Jozsa (interactive)",url:"https://algassert.com/quirk"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Implement Deutsch-Jozsa in Qiskit. Run on IBM quantum simulator.",
       links:[{name:"IBM Quantum Lab (free)",url:"https://quantum.ibm.com/"}]}
    ],
    questions:["What problem does Deutsch-Jozsa solve?","How does it achieve speedup over classical?","What is a quantum oracle?","Build the circuit for a balanced oracle."]
  },
  {
    date:"Week 10 (Jun 3-9)", title:"Grover's Search Algorithm",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Quantum search",
       links:[
         {name:"Qiskit: Grover's Algorithm (12 min)",url:"https://www.youtube.com/results?search_query=qiskit+grover+algorithm+tutorial"},
         {name:"Veritasium: Quantum Computers Explained (15 min)",url:"https://www.youtube.com/watch?v=JhHMJCUmq28"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Grover's algorithm, amplitude amplification, oracle + diffusion operator, √N speedup",
       links:[
         {name:"Qiskit Textbook: Grover's Algorithm",url:"https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/grovers-algorithm"},
         {name:"Brilliant.org: Grover's Algorithm",url:"https://brilliant.org/wiki/grovers-algorithm/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Implement Grover's for 2-3 qubits in Qiskit. Visualize amplitude amplification.",
       links:[{name:"Qiskit Grover Tutorial",url:"https://learning.quantum.ibm.com/tutorial/grovers-algorithm"}]}
    ],
    questions:["How fast is Grover's vs classical search?","What is amplitude amplification?","How many iterations does Grover's need for N items?","Why can't Grover's do better than √N?"]
  },
  {
    date:"Week 11 (Jun 10-16)", title:"Quantum Teleportation & Superdense Coding",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Quantum communication protocols",
       links:[
         {name:"Qiskit: Quantum Teleportation (10 min)",url:"https://www.youtube.com/results?search_query=qiskit+quantum+teleportation+tutorial"},
         {name:"MinutePhysics: Quantum Teleportation (5 min)",url:"https://www.youtube.com/watch?v=DxQK1WDYI_k"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Teleportation protocol, superdense coding, quantum communication, no-cloning theorem",
       links:[
         {name:"Qiskit Textbook: Teleportation",url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information/entanglement-in-action"},
         {name:"Brilliant.org: Quantum Teleportation",url:"https://brilliant.org/wiki/quantum-teleportation/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Build teleportation circuit in Qiskit. Verify it works on simulator.",
       links:[{name:"IBM Quantum Lab",url:"https://quantum.ibm.com/"}]}
    ],
    questions:["Draw the quantum teleportation circuit. Explain each step.","Does teleportation violate the speed of light? Why not?","What is superdense coding? How many classical bits can one qubit carry?","Why is the no-cloning theorem important for quantum security?"]
  },
  {
    date:"Week 12 (Jun 17-23)", title:"Shor's Algorithm (Conceptual) & Quantum Cryptography",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Quantum factoring and cryptography",
       links:[
         {name:"Minutephysics: Shor's Algorithm (15 min)",url:"https://www.youtube.com/watch?v=lvTqbM5Dq4Q"},
         {name:"PBS Space Time: Quantum Cryptography (12 min)",url:"https://www.youtube.com/results?search_query=pbs+space+time+quantum+cryptography"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"RSA encryption basics, why factoring is hard, Shor's algorithm overview, QKD (BB84 protocol)",
       links:[
         {name:"Qiskit Textbook: Shor's Algorithm",url:"https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring"},
         {name:"Khan Academy: Cryptography",url:"https://www.khanacademy.org/computing/computer-science/cryptography"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Implement simple RSA in Python. Understand why quantum threatens it.",
       links:[{name:"Python RSA Tutorial",url:"https://www.geeksforgeeks.org/rsa-algorithm-cryptography/"}]}
    ],
    questions:["Why would Shor's algorithm break RSA encryption?","What is the Quantum Fourier Transform at a high level?","Explain the BB84 quantum key distribution protocol.","Why is quantum cryptography theoretically unhackable?"]
  }
];

const MONTH4 = [
  {
    date:"Week 13 (Jun 24-30)", title:"Quantum Error Correction & NISQ Era",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Why quantum computers make errors",
       links:[
         {name:"Qiskit: Quantum Error Correction (12 min)",url:"https://www.youtube.com/results?search_query=qiskit+quantum+error+correction+2024"},
         {name:"Veritasium: Why Quantum Computing is Hard (15 min)",url:"https://www.youtube.com/results?search_query=veritasium+quantum+computing+hard"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Decoherence, noise, bit-flip/phase-flip errors, repetition code, NISQ devices",
       links:[
         {name:"Qiskit Textbook: Quantum Errors",url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information/quantum-circuits"},
         {name:"IBM: What is NISQ?",url:"https://www.ibm.com/topics/quantum-computing"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Simulate noise in Qiskit. Build a simple error correction circuit.",
       links:[{name:"Qiskit Aer: Noise Simulation",url:"https://qiskit.github.io/qiskit-aer/"}]}
    ],
    questions:["What causes errors in quantum computers?","What is decoherence?","Explain the 3-qubit bit-flip code.","What does NISQ stand for and why does it matter?"]
  },
  {
    date:"Week 14 (Jul 1-7)", title:"Quantum Machine Learning (Intro)",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Where quantum meets AI",
       links:[
         {name:"Qiskit: Quantum Machine Learning (10 min)",url:"https://www.youtube.com/results?search_query=qiskit+quantum+machine+learning+intro"},
         {name:"PennyLane: QML Introduction (12 min)",url:"https://www.youtube.com/results?search_query=pennylane+quantum+machine+learning+intro"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Variational circuits, VQE, QAOA, quantum kernels, hybrid quantum-classical algorithms",
       links:[
         {name:"PennyLane: QML Tutorials (free)",url:"https://pennylane.ai/qml/"},
         {name:"Qiskit Machine Learning",url:"https://qiskit-community.github.io/qiskit-machine-learning/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Build a simple variational circuit in Qiskit or PennyLane.",
       links:[{name:"PennyLane: First Variational Circuit",url:"https://pennylane.ai/qml/demos/tutorial_qubit_rotation/"}]}
    ],
    questions:["What is a variational quantum algorithm?","How does VQE work at a high level?","What is a quantum kernel?","Why are hybrid quantum-classical algorithms important for near-term devices?"]
  },
  {
    date:"Week 15 (Jul 8-14)", title:"Quantum Hardware & Real Quantum Computers",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"How quantum computers are built",
       links:[
         {name:"IBM: Inside a Quantum Computer (10 min)",url:"https://www.youtube.com/watch?v=OWJCfOvochA"},
         {name:"Google: Quantum Supremacy Explained (12 min)",url:"https://www.youtube.com/results?search_query=google+quantum+supremacy+explained"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Superconducting qubits, trapped ions, photonic, neutral atoms, quantum advantage milestones",
       links:[
         {name:"IBM Quantum Roadmap",url:"https://www.ibm.com/quantum/roadmap"},
         {name:"Google Quantum AI",url:"https://quantumai.google/"},
         {name:"AWS Braket: Quantum Hardware",url:"https://aws.amazon.com/braket/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Run your circuit on a REAL IBM quantum computer (free via IBM Quantum)!",
       links:[{name:"IBM Quantum Platform (free)",url:"https://quantum.ibm.com/"}]}
    ],
    questions:["Compare superconducting vs trapped ion qubits.","What did Google's quantum supremacy experiment demonstrate?","Why do quantum computers need to be so cold?","What is IBM's quantum roadmap for the next 5 years?"]
  },
  {
    date:"Week 16 (Jul 15-21)", title:"Mid-Point Project: Quantum Game or Simulator",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Quantum computing projects for inspiration",
       links:[
         {name:"Qiskit: Community Projects",url:"https://www.youtube.com/results?search_query=qiskit+community+project+2024"},
         {name:"Quantum Games (QPong, etc.)",url:"https://github.com/search?q=quantum+game+qiskit"}
       ]},
      {t:"0:15-0:45",type:"🛠️ Build",content:"Choose a project: Quantum coin flip game, quantum random number generator, or quantum state visualizer",
       links:[
         {name:"Qiskit: Quantum Random Number Generator",url:"https://learning.quantum.ibm.com/tutorial/build-your-first-quantum-circuit"},
         {name:"Quantum Games GitHub",url:"https://github.com/qiskit-community/qiskit-games"}
       ]},
      {t:"0:45-1:00",type:"📝 Present",content:"Write up what you built, what you learned, and explain the quantum concepts used",links:[]}
    ],
    questions:["Explain the quantum concepts in your project.","What would you improve if you had more time?","How does your project demonstrate superposition or entanglement?","Could a classical computer do the same thing? Why or why not?"]
  }
];
