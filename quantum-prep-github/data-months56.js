// ── Month 5-6: Advanced Topics & Certification ──
const MONTH5 = [
  {
    date:"Week 17 (Jul 22-28)", title:"Quantum Chemistry & Real-World Applications",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Quantum computing applications",
       links:[
         {name:"IBM: Quantum for Chemistry (10 min)",url:"https://www.youtube.com/results?search_query=ibm+quantum+chemistry+simulation"},
         {name:"Kurzgesagt: Quantum Biology (12 min)",url:"https://www.youtube.com/results?search_query=kurzgesagt+quantum+biology"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Molecular simulation, drug discovery, materials science, optimization problems, quantum finance",
       links:[
         {name:"Qiskit Nature: Chemistry Tutorials",url:"https://qiskit-community.github.io/qiskit-nature/"},
         {name:"IBM: Quantum Use Cases",url:"https://www.ibm.com/quantum/use-cases"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Simulate a simple molecule (H₂) using VQE in Qiskit Nature",
       links:[{name:"Qiskit Nature: H₂ Tutorial",url:"https://qiskit-community.github.io/qiskit-nature/tutorials/01_electronic_structure.html"}]}
    ],
    questions:["Why are quantum computers good at simulating molecules?","What is VQE and how does it help chemistry?","Name 3 real-world applications of quantum computing.","Why can't classical computers simulate large molecules efficiently?"]
  },
  {
    date:"Week 18 (Jul 29 - Aug 4)", title:"Quantum Information Theory",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Information in quantum systems",
       links:[
         {name:"PBS Space Time: Quantum Information (12 min)",url:"https://www.youtube.com/results?search_query=pbs+space+time+quantum+information"},
         {name:"3Blue1Brown: Information Theory (15 min)",url:"https://www.youtube.com/results?search_query=3blue1brown+information+theory"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Quantum entropy, density matrices, quantum channels, fidelity, quantum advantage proofs",
       links:[
         {name:"Qiskit Textbook: Quantum Information",url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information"},
         {name:"Brilliant.org: Information Theory",url:"https://brilliant.org/courses/information-theory/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Calculate quantum state fidelity and entropy in Qiskit",
       links:[{name:"Qiskit: Quantum Info Module",url:"https://docs.quantum.ibm.com/api/qiskit/quantum_info"}]}
    ],
    questions:["What is quantum entropy?","How is quantum information different from classical information?","What is a density matrix and when do you need one?","What does 'quantum advantage' formally mean?"]
  },
  {
    date:"Week 19 (Aug 5-11)", title:"Advanced Algorithms: QAOA & Quantum Simulation",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Optimization and simulation",
       links:[
         {name:"Qiskit: QAOA Explained (12 min)",url:"https://www.youtube.com/results?search_query=qiskit+qaoa+tutorial"},
         {name:"PennyLane: Quantum Simulation (10 min)",url:"https://www.youtube.com/results?search_query=pennylane+quantum+simulation+tutorial"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"QAOA for combinatorial optimization, Hamiltonian simulation, Trotter decomposition",
       links:[
         {name:"Qiskit: QAOA Tutorial",url:"https://learning.quantum.ibm.com/tutorial/quantum-approximate-optimization-algorithm"},
         {name:"PennyLane: Optimization Tutorials",url:"https://pennylane.ai/qml/demos_optimization/"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Solve a small optimization problem (MaxCut) using QAOA in Qiskit",
       links:[{name:"Qiskit Optimization",url:"https://qiskit-community.github.io/qiskit-optimization/"}]}
    ],
    questions:["What type of problems can QAOA solve?","What is a Hamiltonian in quantum computing?","How does QAOA compare to classical optimization?","What is the MaxCut problem?"]
  },
  {
    date:"Week 20 (Aug 12-18)", title:"Quantum Computing Landscape & Career Paths",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"The future of quantum",
       links:[
         {name:"IBM: Future of Quantum Computing (10 min)",url:"https://www.youtube.com/results?search_query=ibm+future+quantum+computing+2025"},
         {name:"Google Quantum AI: What's Next (10 min)",url:"https://www.youtube.com/results?search_query=google+quantum+ai+whats+next+2025"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Quantum startups, research labs, career paths, quantum-safe cryptography, timeline predictions",
       links:[
         {name:"Quantum Computing Report",url:"https://quantumcomputingreport.com/"},
         {name:"IBM Quantum Network",url:"https://www.ibm.com/quantum/network"},
         {name:"Google Quantum AI Blog",url:"https://quantumai.google/learn"}
       ]},
      {t:"0:45-1:00",type:"📝 Reflect",content:"Write your quantum computing vision: What excites you? What do you want to explore next?",links:[]}
    ],
    questions:["What are the biggest challenges facing quantum computing today?","When do experts predict fault-tolerant quantum computers?","What career paths exist in quantum computing?","What is post-quantum cryptography and why does it matter?"]
  }
];

const MONTH6 = [
  {
    date:"Week 21 (Aug 19-25)", title:"Certification Prep: IBM Quantum Fundamentals",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Certification overview",
       links:[
         {name:"IBM: Quantum Learning Path Overview",url:"https://learning.quantum.ibm.com/"},
         {name:"Qiskit Certification Tips (YouTube)",url:"https://www.youtube.com/results?search_query=qiskit+certification+tips+2025"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Review: quantum states, gates, circuits, measurement, entanglement, algorithms",
       links:[
         {name:"IBM Quantum Learning (free courses)",url:"https://learning.quantum.ibm.com/"},
         {name:"Qiskit Textbook: Full Course",url:"https://learning.quantum.ibm.com/catalog/courses"}
       ]},
      {t:"0:45-1:00",type:"📝 Practice",content:"Take practice quizzes on IBM Quantum Learning platform",
       links:[{name:"IBM Quantum Learning: Courses with Quizzes",url:"https://learning.quantum.ibm.com/catalog/courses"}]}
    ],
    questions:["What is the Bloch sphere representation of |+⟩?","Draw the circuit for quantum teleportation from memory.","How many classical bits can superdense coding send with one qubit?","What is the complexity of Grover's algorithm?"]
  },
  {
    date:"Week 22 (Aug 26 - Sep 1)", title:"Certification Prep: Practice Problems",
    blocks:[
      {t:"0:00-0:15",type:"🎬 Watch",content:"Review weak areas",
       links:[
         {name:"Qiskit: Common Mistakes (10 min)",url:"https://www.youtube.com/results?search_query=qiskit+common+mistakes+beginners"},
         {name:"Looking Glass Universe: Quantum Review",url:"https://www.youtube.com/results?search_query=looking+glass+universe+quantum+review"}
       ]},
      {t:"0:15-0:45",type:"📖 Study",content:"Focus on weak areas: math, algorithms, or hardware concepts",
       links:[
         {name:"Brilliant.org: Quantum Computing (review)",url:"https://brilliant.org/courses/quantum-computing/"},
         {name:"IBM Quantum Challenges (past problems)",url:"https://github.com/search?q=ibm+quantum+challenge"}
       ]},
      {t:"0:45-1:00",type:"🐍 Code",content:"Solve 5 quantum coding challenges",
       links:[{name:"Quantum Katas (Microsoft, free)",url:"https://quantum.microsoft.com/en-us/experience/quantum-katas"}]}
    ],
    questions:["Implement Grover's algorithm for 3 qubits from memory.","What is the matrix representation of CNOT?","Calculate the output state of H⊗H applied to |00⟩.","Explain quantum error correction in 3 sentences."]
  },
  {
    date:"Week 23 (Sep 2-8)", title:"Final Project: Build Something Quantum",
    blocks:[
      {t:"0:00-0:30",type:"🛠️ Build",content:"Choose and build a capstone project",
       links:[
         {name:"Qiskit Community Projects",url:"https://github.com/qiskit-community"},
         {name:"PennyLane Demos",url:"https://pennylane.ai/qml/demos/"},
         {name:"Quantum Open Source Foundation",url:"https://qosf.org/"}
       ]},
      {t:"0:30-1:00",type:"📝 Document",content:"Write a project report: problem, approach, quantum concepts used, results, what you learned",links:[]}
    ],
    questions:["Present your project in 5 minutes.","What quantum concepts does your project use?","What surprised you while building it?","What would you build next?"]
  },
  {
    date:"Week 24 (Sep 9-15)", title:"🎓 Certification & Next Steps",
    blocks:[
      {t:"0:00-0:30",type:"🎓 Certify",content:"Take the IBM Quantum certification or Brilliant.org completion",
       links:[
         {name:"IBM Quantum Learning: Earn Badges (free)",url:"https://learning.quantum.ibm.com/"},
         {name:"Brilliant.org: Quantum Computing Certificate",url:"https://brilliant.org/courses/quantum-computing/"},
         {name:"Coursera: Intro to Quantum Computing (certificate)",url:"https://www.coursera.org/learn/quantum-computing-algorithms"},
         {name:"edX: Quantum Computing Fundamentals (MITx)",url:"https://www.edx.org/learn/quantum-computing/massachusetts-institute-of-technology-quantum-computing-fundamentals"},
         {name:"Microsoft: Quantum Katas Completion",url:"https://quantum.microsoft.com/en-us/experience/quantum-katas"}
       ]},
      {t:"0:30-1:00",type:"📝 Plan",content:"Plan your next 6 months: advanced courses, research, competitions",
       links:[
         {name:"Qiskit Global Summer School (annual, free)",url:"https://qiskit.org/events/summer-school/"},
         {name:"Quantum Open Source Foundation: Mentorship",url:"https://qosf.org/qc_mentorship/"},
         {name:"MIT OCW: Quantum Physics (free)",url:"https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"},
         {name:"Science Olympiad: Quantum Events",url:"https://scioly.org/"}
       ]}
    ],
    questions:["What are you most proud of learning?","Explain quantum computing to a friend in 2 minutes.","What area of quantum do you want to explore next?","How could quantum computing change the world in your lifetime?"]
  }
];
