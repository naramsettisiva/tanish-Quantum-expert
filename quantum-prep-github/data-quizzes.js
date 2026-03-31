// ── Weekly Quizzes: Objective Q&A ──
const QUIZZES = {
1: {title:"Quantum Foundations",questions:[
  {q:"What did Max Planck discover about energy?",opts:["Energy is continuous","Energy comes in discrete packets called quanta","Energy cannot be measured","Energy only exists as light"],ans:1},
  {q:"What is the formula for photon energy?",opts:["E = mc²","E = ½mv²","E = hf","E = kT"],ans:2},
  {q:"The photoelectric effect was explained by:",opts:["Newton","Bohr","Schrödinger","Einstein"],ans:3},
  {q:"In the double-slit experiment, a single electron:",opts:["Goes through one slit only","Goes through both slits simultaneously","Doesn't go through either slit","Destroys the slits"],ans:1},
  {q:"De Broglie's wavelength formula is:",opts:["λ = hf","λ = mc²","λ = h/mv","λ = h/E"],ans:2},
  {q:"Why don't everyday objects show wave behavior?",opts:["They're too hot","Planck's constant is extremely small","They move too slowly","Gravity prevents it"],ans:1},
  {q:"In the Bohr model, electrons:",opts:["Orbit randomly","Orbit in fixed energy levels","Don't move","Orbit the nucleus continuously"],ans:1},
  {q:"When an electron drops from n=3 to n=1, it:",opts:["Absorbs a photon","Emits a photon","Loses mass","Gains charge"],ans:1},
  {q:"The speed of light is approximately:",opts:["3 × 10⁶ m/s","3 × 10⁸ m/s","3 × 10¹⁰ m/s","3 × 10¹² m/s"],ans:1},
  {q:"Planck's constant h is approximately:",opts:["6.626 × 10⁻³⁴ J·s","6.626 × 10⁻²⁴ J·s","9.8 m/s²","3 × 10⁸ m/s"],ans:0}
]},
2: {title:"Wave-Particle Duality & Bohr Model",questions:[
  {q:"An interference pattern in the double-slit experiment proves:",opts:["Particle nature","Wave nature","Both wave and particle","Neither"],ans:1},
  {q:"If you observe which slit a particle goes through:",opts:["Pattern stays the same","Interference pattern disappears","Particle stops moving","Two patterns appear"],ans:1},
  {q:"Higher frequency light has:",opts:["Less energy","More energy","Same energy","No energy"],ans:1},
  {q:"The ground state of hydrogen is:",opts:["n = 0","n = 1","n = 2","n = ∞"],ans:1},
  {q:"Emission spectra are unique because:",opts:["All atoms are the same","Each element has different energy levels","Light is always white","Electrons don't exist"],ans:1},
  {q:"c = λf means:",opts:["Speed = wavelength × frequency","Speed = wavelength / frequency","Speed = frequency / wavelength","None of these"],ans:0},
  {q:"A photon with wavelength 500nm is in the:",opts:["Ultraviolet range","Visible range (green)","Infrared range","X-ray range"],ans:1},
  {q:"The Bohr model fails for:",opts:["Hydrogen only","Atoms with more than one electron","All atoms","No atoms"],ans:1},
  {q:"Ionization energy of hydrogen is:",opts:["1.6 eV","3.4 eV","13.6 eV","100 eV"],ans:2},
  {q:"De Broglie wavelength of a heavier object is:",opts:["Larger","Smaller","The same","Zero"],ans:1}
]},
3: {title:"Energy Levels & Photons",questions:[
  {q:"E = hf: if frequency doubles, energy:",opts:["Halves","Doubles","Stays same","Quadruples"],ans:1},
  {q:"An electron absorbs a photon and moves to a higher level. This is called:",opts:["Emission","Excitation","Ionization","Decay"],ans:1},
  {q:"The Balmer series corresponds to transitions ending at:",opts:["n = 1","n = 2","n = 3","n = ∞"],ans:1},
  {q:"Which has more energy: UV light or infrared?",opts:["Infrared","UV light","They're equal","Depends on intensity"],ans:1},
  {q:"1 electron-volt (eV) equals:",opts:["1.6 × 10⁻¹⁹ J","1.6 × 10⁻³⁴ J","6.626 × 10⁻³⁴ J","9.8 J"],ans:0},
  {q:"Why do neon signs glow specific colors?",opts:["They're painted","Electrons transition between specific energy levels","The glass is colored","Magic"],ans:1},
  {q:"A photon is:",opts:["A particle of matter","A particle of light with zero mass","An electron","A proton"],ans:1},
  {q:"The electromagnetic spectrum from lowest to highest energy:",opts:["Gamma, X-ray, UV, visible, IR, radio","Radio, IR, visible, UV, X-ray, gamma","Visible, UV, IR, radio, X-ray, gamma","Random order"],ans:1},
  {q:"Spectroscopy allows us to determine:",opts:["The color of stars","The chemical composition of stars","The size of stars","The age of stars"],ans:1},
  {q:"When all electrons are in the lowest possible energy levels, the atom is in its:",opts:["Excited state","Ground state","Ionized state","Plasma state"],ans:1}
]},
4: {title:"Uncertainty & Wave Functions",questions:[
  {q:"The Heisenberg Uncertainty Principle states:",opts:["We can know everything precisely","Position and momentum can't both be known precisely","Energy is uncertain","Time doesn't exist"],ans:1},
  {q:"Δx · Δp ≥ ℏ/2 means:",opts:["More precise position = less precise momentum","Both can be zero","Only applies to large objects","Is just a measurement limitation"],ans:0},
  {q:"A wave function ψ describes:",opts:["The exact position of a particle","The probability amplitude of finding a particle","The speed of a particle","The mass of a particle"],ans:1},
  {q:"|ψ|² gives:",opts:["Energy","Momentum","Probability density","Wave speed"],ans:2},
  {q:"Wave function collapse happens when:",opts:["The particle dies","A measurement is made","Time passes","Nothing happens"],ans:1},
  {q:"The Born rule states probability = :",opts:["|ψ|","|ψ|²","ψ²","ψ"],ans:1},
  {q:"The uncertainty principle is NOT about:",opts:["Fundamental quantum limits","Measurement disturbing the system","Our instruments being bad","The nature of reality"],ans:2},
  {q:"ℏ (h-bar) equals:",opts:["h/2π","h × 2π","h²","2h"],ans:0},
  {q:"A particle in a box has:",opts:["Continuous energy levels","Discrete energy levels","No energy","Infinite energy"],ans:1},
  {q:"Schrödinger's cat thought experiment illustrates:",opts:["Animal cruelty","Superposition of macroscopic states","Classical mechanics","Gravity"],ans:1}
]},
5: {title:"Superposition & Quantum States",questions:[
  {q:"A qubit in state α|0⟩ + β|1⟩ requires:",opts:["|α|² + |β|² = 0","|α|² + |β|² = 1","|α| + |β| = 1","α + β = 1"],ans:1},
  {q:"The state |+⟩ = (|0⟩ + |1⟩)/√2 when measured gives |0⟩ with probability:",opts:["0%","25%","50%","100%"],ans:2},
  {q:"|0⟩ as a vector is:",opts:["[0, 1]ᵀ","[1, 0]ᵀ","[1, 1]ᵀ","[0, 0]ᵀ"],ans:1},
  {q:"The Hadamard gate H applied to |0⟩ gives:",opts:["|1⟩","|0⟩","(|0⟩ + |1⟩)/√2","(|0⟩ - |1⟩)/√2"],ans:2},
  {q:"How many classical bits can represent the same info as n qubits?",opts:["n","2n","2ⁿ","n²"],ans:2},
  {q:"Measurement of a qubit in superposition is:",opts:["Deterministic","Probabilistic","Impossible","Always |0⟩"],ans:1},
  {q:"The X gate does:",opts:["Nothing","Flips |0⟩ ↔ |1⟩","Creates superposition","Measures the qubit"],ans:1},
  {q:"On the Bloch sphere, |0⟩ is at the:",opts:["South pole","North pole","Equator","Center"],ans:1},
  {q:"Dirac notation |ψ⟩ is called a:",opts:["Bra","Ket","Bracket","Braket"],ans:1},
  {q:"A qubit differs from a classical bit because it can be:",opts:["Only 0","Only 1","0 or 1","In superposition of 0 and 1"],ans:3}
]},
6: {title:"Entanglement",questions:[
  {q:"The Bell state |Φ+⟩ = (|00⟩ + |11⟩)/√2 means:",opts:["Qubits are independent","Qubits always have opposite values","Qubits always have the same value when measured","Qubits are destroyed"],ans:2},
  {q:"Entanglement is created by:",opts:["Measuring both qubits","Applying H then CNOT","Applying X to both","Doing nothing"],ans:1},
  {q:"Can entanglement send information faster than light?",opts:["Yes","No — you still need classical communication","Sometimes","Only in theory"],ans:1},
  {q:"The no-cloning theorem says:",opts:["You can copy any quantum state","You cannot copy an unknown quantum state","Cloning is easy","Only entangled states can be cloned"],ans:1},
  {q:"Bell's theorem proved:",opts:["Einstein was right about hidden variables","No local hidden variable theory can explain quantum mechanics","Quantum mechanics is wrong","Entanglement doesn't exist"],ans:1},
  {q:"CNOT gate: if control is |1⟩ and target is |0⟩, the target becomes:",opts:["|0⟩","|1⟩","|+⟩","Undefined"],ans:1},
  {q:"How many Bell states exist?",opts:["1","2","4","8"],ans:2},
  {q:"EPR stands for:",opts:["Einstein-Podolsky-Rosen","Electron-Proton-Rotation","Energy-Phase-Resonance","None of these"],ans:0},
  {q:"Measuring one entangled qubit:",opts:["Has no effect on the other","Instantly determines the other's state","Destroys both qubits","Takes time to affect the other"],ans:1},
  {q:"Entanglement is a resource for:",opts:["Teleportation and superdense coding","Making qubits faster","Classical computing","Nothing useful"],ans:0}
]},
7: {title:"Quantum Gates & Circuits",questions:[
  {q:"The Pauli-X matrix is:",opts:["[[1,0],[0,1]]","[[0,1],[1,0]]","[[1,0],[0,-1]]","[[0,-i],[i,0]]"],ans:1},
  {q:"The Pauli-Z matrix is:",opts:["[[1,0],[0,1]]","[[0,1],[1,0]]","[[1,0],[0,-1]]","[[0,-i],[i,0]]"],ans:2},
  {q:"All quantum gates must be:",opts:["Hermitian","Unitary","Diagonal","Symmetric"],ans:1},
  {q:"The identity gate does:",opts:["Flips the qubit","Nothing — state unchanged","Creates superposition","Measures"],ans:1},
  {q:"H gate applied twice (H²) equals:",opts:["H","X","Identity (I)","Z"],ans:2},
  {q:"To create |Φ+⟩ Bell state from |00⟩:",opts:["Apply X to both","Apply H to first, then CNOT","Apply CNOT only","Apply Z to both"],ans:1},
  {q:"The Toffoli gate is a:",opts:["Single-qubit gate","Two-qubit gate","Three-qubit gate (CCNOT)","Four-qubit gate"],ans:2},
  {q:"Quantum circuits are read:",opts:["Right to left","Top to bottom","Left to right","Bottom to top"],ans:2},
  {q:"A controlled-Z (CZ) gate applies Z to target when control is:",opts:["|0⟩","|1⟩","In superposition","Measured"],ans:1},
  {q:"The SWAP gate:",opts:["Swaps two qubit states","Deletes a qubit","Creates entanglement","Measures both qubits"],ans:0}
]},
8: {title:"Linear Algebra for Quantum",questions:[
  {q:"The inner product ⟨0|1⟩ equals:",opts:["0","1","i","-1"],ans:0},
  {q:"The tensor product of |0⟩ and |1⟩ is:",opts:["[0,1,0,0]ᵀ","[1,0,0,0]ᵀ","[0,0,1,0]ᵀ","[0,0,0,1]ᵀ"],ans:0},
  {q:"i² equals:",opts:["1","-1","i","0"],ans:1},
  {q:"|3 + 4i| equals:",opts:["7","5","25","1"],ans:1},
  {q:"Two qubits live in a space of dimension:",opts:["2","3","4","8"],ans:2},
  {q:"An eigenvalue equation is:",opts:["A + v = λ","Av = λv","A = λ","v = λA"],ans:1},
  {q:"The conjugate transpose of a matrix A is written:",opts:["A*","Aᵀ","A†","A⁻¹"],ans:2},
  {q:"For a unitary matrix U, U†U equals:",opts:["U","0","Identity I","U²"],ans:2},
  {q:"Euler's formula: e^(iπ) equals:",opts:["1","0","-1","i"],ans:2},
  {q:"The Hadamard matrix H = (1/√2)[[1,1],[1,-1]]. H×[1,0]ᵀ equals:",opts:["[1,0]ᵀ","[0,1]ᵀ","[1/√2, 1/√2]ᵀ","[1/√2, -1/√2]ᵀ"],ans:2}
]}
};
// Weeks 9-24 follow same pattern — add as student progresses
for (let w = 9; w <= 36; w++) {
  if (!QUIZZES[w]) QUIZZES[w] = QUIZZES[Math.min(8, Math.ceil(w/4.5))];
}
