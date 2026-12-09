export type BranchId = "CS" | "DA" | "EEE";
export type TopicStatus = "not_started" | "in_progress" | "revised" | "mastered";

export type Topic = { id: string; name: string };
export type Subject = { id: string; name: string; topics: Topic[] };
export type Branch = {
  id: BranchId;
  label: string;
  full: string;
  subjects: Subject[];
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
};

export type Flashcard = { id: string; front: string; back: string; subject: string };

const apt = (prefix: string): Subject => ({
  id: "GA",
  name: "General Aptitude",
  topics: [
    { id: `${prefix}-ga-verbal`, name: "Verbal ability: grammar, vocabulary, reading" },
    { id: `${prefix}-ga-quant`, name: "Quantitative aptitude: ratios, percentages, profit" },
    { id: `${prefix}-ga-num`, name: "Number systems, progressions, averages" },
    { id: `${prefix}-ga-geom`, name: "Geometry, mensuration, data interpretation" },
    { id: `${prefix}-ga-anal`, name: "Analytical aptitude and logical reasoning" },
    { id: `${prefix}-ga-spatial`, name: "Spatial aptitude" },
  ],
});

export const GATE_DATA: Record<BranchId, Branch> = {
  CS: {
    id: "CS",
    label: "CS",
    full: "Computer Science & IT",
    subjects: [
      apt("cs"),
      {
        id: "EM",
        name: "Engineering Mathematics",
        topics: [
          { id: "cs-em-disc", name: "Discrete mathematics: sets, relations, graphs" },
          { id: "cs-em-logic", name: "Propositional and predicate logic" },
          { id: "cs-em-comb", name: "Combinatorics and recurrence relations" },
          { id: "cs-em-la", name: "Linear algebra: matrices, eigenvalues" },
          { id: "cs-em-calc", name: "Calculus: limits, continuity, maxima" },
          { id: "cs-em-prob", name: "Probability and random variables" },
        ],
      },
      {
        id: "DL",
        name: "Digital Logic",
        topics: [
          { id: "cs-dl-bool", name: "Boolean algebra and minimization" },
          { id: "cs-dl-comb", name: "Combinational circuits: adder, MUX, decoder" },
          { id: "cs-dl-seq", name: "Sequential circuits: flip-flops, counters" },
          { id: "cs-dl-num", name: "Number representations and computer arithmetic" },
        ],
      },
      {
        id: "COA",
        name: "Computer Organization & Architecture",
        topics: [
          { id: "cs-coa-isa", name: "Machine instructions and addressing modes" },
          { id: "cs-coa-alu", name: "ALU, data-path and control unit" },
          { id: "cs-coa-pipe", name: "Instruction pipelining and hazards" },
          { id: "cs-coa-mem", name: "Memory hierarchy, cache, virtual memory" },
          { id: "cs-coa-io", name: "I/O interface and interrupts" },
        ],
      },
      {
        id: "PDS",
        name: "Programming & Data Structures",
        topics: [
          { id: "cs-pds-c", name: "Programming in C: pointers, recursion, scope" },
          { id: "cs-pds-arr", name: "Arrays, stacks, queues, linked lists" },
          { id: "cs-pds-tree", name: "Trees, BST, heaps, hashing" },
          { id: "cs-pds-graphds", name: "Graph representations" },
        ],
      },
      {
        id: "ALGO",
        name: "Algorithms",
        topics: [
          { id: "cs-al-asym", name: "Asymptotic analysis and recurrences" },
          { id: "cs-al-sort", name: "Searching and sorting" },
          { id: "cs-al-greedy", name: "Greedy algorithms" },
          { id: "cs-al-dp", name: "Dynamic programming" },
          { id: "cs-al-graph", name: "Graph algorithms: BFS, DFS, shortest paths, MST" },
          { id: "cs-al-np", name: "Complexity classes and NP-completeness" },
        ],
      },
      {
        id: "TOC",
        name: "Theory of Computation",
        topics: [
          { id: "cs-toc-reg", name: "Regular languages, DFA/NFA, pumping lemma" },
          { id: "cs-toc-cfg", name: "Context-free grammars and pushdown automata" },
          { id: "cs-toc-tm", name: "Turing machines and decidability" },
          { id: "cs-toc-und", name: "Undecidability and closure properties" },
        ],
      },
      {
        id: "CD",
        name: "Compiler Design",
        topics: [
          { id: "cs-cd-lex", name: "Lexical analysis and regular expressions" },
          { id: "cs-cd-parse", name: "Parsing: LL, LR, SLR, LALR" },
          { id: "cs-cd-sdt", name: "Syntax-directed translation" },
          { id: "cs-cd-run", name: "Runtime environments and intermediate code" },
          { id: "cs-cd-opt", name: "Code generation and optimization" },
        ],
      },
      {
        id: "OS",
        name: "Operating Systems",
        topics: [
          { id: "cs-os-proc", name: "Processes, threads and CPU scheduling" },
          { id: "cs-os-sync", name: "Synchronization and deadlocks" },
          { id: "cs-os-mem", name: "Memory management and paging" },
          { id: "cs-os-vm", name: "Virtual memory and page replacement" },
          { id: "cs-os-fs", name: "File systems and disk scheduling" },
        ],
      },
      {
        id: "DB",
        name: "Databases",
        topics: [
          { id: "cs-db-er", name: "ER model and relational model" },
          { id: "cs-db-sql", name: "SQL and relational algebra" },
          { id: "cs-db-norm", name: "Functional dependencies and normalization" },
          { id: "cs-db-txn", name: "Transactions, concurrency and recovery" },
          { id: "cs-db-idx", name: "File organization and indexing" },
        ],
      },
      {
        id: "CN",
        name: "Computer Networks",
        topics: [
          { id: "cs-cn-arch", name: "Layered architecture and switching" },
          { id: "cs-cn-dll", name: "Data link: framing, error control, MAC" },
          { id: "cs-cn-net", name: "IP addressing, subnetting and routing" },
          { id: "cs-cn-trans", name: "TCP, UDP, flow and congestion control" },
          { id: "cs-cn-app", name: "Application protocols and basics of security" },
        ],
      },
    ],
  },
  DA: {
    id: "DA",
    label: "DA",
    full: "Data Science & Artificial Intelligence",
    subjects: [
      apt("da"),
      {
        id: "PS",
        name: "Probability & Statistics",
        topics: [
          { id: "da-ps-count", name: "Counting, probability axioms, Bayes" },
          { id: "da-ps-rv", name: "Random variables and expectation" },
          { id: "da-ps-dist", name: "Discrete and continuous distributions" },
          { id: "da-ps-inf", name: "Estimation, hypothesis testing, confidence intervals" },
          { id: "da-ps-corr", name: "Correlation, regression and sampling" },
        ],
      },
      {
        id: "LA",
        name: "Linear Algebra",
        topics: [
          { id: "da-la-sys", name: "Systems of linear equations and rank" },
          { id: "da-la-vec", name: "Vector spaces, basis and dimension" },
          { id: "da-la-eig", name: "Eigenvalues, diagonalization, orthogonality" },
          { id: "da-la-svd", name: "Projections, least squares and SVD" },
        ],
      },
      {
        id: "CO",
        name: "Calculus & Optimization",
        topics: [
          { id: "da-co-uni", name: "Single-variable calculus" },
          { id: "da-co-multi", name: "Partial derivatives and gradients" },
          { id: "da-co-conv", name: "Convex sets and convex functions" },
          { id: "da-co-opt", name: "Unconstrained and constrained optimization" },
        ],
      },
      {
        id: "PDA",
        name: "Programming, Data Structures & Algorithms",
        topics: [
          { id: "da-pda-prog", name: "Programming, recursion and complexity" },
          { id: "da-pda-ds", name: "Lists, trees, heaps and hashing" },
          { id: "da-pda-algo", name: "Searching, sorting, greedy and DP" },
          { id: "da-pda-graph", name: "Graph search and shortest paths" },
        ],
      },
      {
        id: "DBW",
        name: "Database Management & Warehousing",
        topics: [
          { id: "da-dbw-model", name: "ER model, relational model and SQL" },
          { id: "da-dbw-norm", name: "Normalization and indexing" },
          { id: "da-dbw-wh", name: "Data warehousing, ETL and OLAP" },
          { id: "da-dbw-nosql", name: "Data models for analytics" },
        ],
      },
      {
        id: "ML",
        name: "Machine Learning",
        topics: [
          { id: "da-ml-sup", name: "Supervised learning: regression and classification" },
          { id: "da-ml-bias", name: "Bias-variance, regularization and validation" },
          { id: "da-ml-tree", name: "Decision trees, ensembles and SVM" },
          { id: "da-ml-unsup", name: "Clustering, PCA and dimensionality reduction" },
          { id: "da-ml-nn", name: "Neural networks and evaluation metrics" },
        ],
      },
      {
        id: "AI",
        name: "Artificial Intelligence",
        topics: [
          { id: "da-ai-search", name: "Uninformed and informed search" },
          { id: "da-ai-game", name: "Adversarial search and heuristics" },
          { id: "da-ai-kr", name: "Knowledge representation and reasoning" },
          { id: "da-ai-unc", name: "Uncertainty and probabilistic reasoning" },
        ],
      },
    ],
  },
  EEE: {
    id: "EEE",
    label: "EEE",
    full: "Electrical Engineering",
    subjects: [
      apt("ee"),
      {
        id: "EM",
        name: "Engineering Mathematics",
        topics: [
          { id: "ee-em-la", name: "Linear algebra" },
          { id: "ee-em-calc", name: "Calculus and vector calculus" },
          { id: "ee-em-de", name: "Differential equations" },
          { id: "ee-em-cv", name: "Complex variables" },
          { id: "ee-em-prob", name: "Probability and statistics" },
        ],
      },
      {
        id: "EC",
        name: "Electric Circuits",
        topics: [
          { id: "ee-ec-kvl", name: "KCL, KVL and network theorems" },
          { id: "ee-ec-ac", name: "Sinusoidal steady state and resonance" },
          { id: "ee-ec-tran", name: "Transient response of RLC circuits" },
          { id: "ee-ec-two", name: "Two-port networks and graph theory basics" },
        ],
      },
      {
        id: "EMF",
        name: "Electromagnetic Fields",
        topics: [
          { id: "ee-emf-es", name: "Electrostatics: Coulomb, Gauss, potential" },
          { id: "ee-emf-mag", name: "Magnetostatics: Biot-Savart, Ampere" },
          { id: "ee-emf-max", name: "Faraday, Maxwell and electromagnetic waves" },
        ],
      },
      {
        id: "SS",
        name: "Signals & Systems",
        topics: [
          { id: "ee-ss-lti", name: "Continuous and discrete LTI systems" },
          { id: "ee-ss-ft", name: "Fourier series and transforms" },
          { id: "ee-ss-lap", name: "Laplace and Z-transforms" },
          { id: "ee-ss-samp", name: "Sampling and convolution" },
        ],
      },
      {
        id: "EMC",
        name: "Electrical Machines",
        topics: [
          { id: "ee-emc-tf", name: "Single and three-phase transformers" },
          { id: "ee-emc-dc", name: "DC machines" },
          { id: "ee-emc-im", name: "Induction machines" },
          { id: "ee-emc-sm", name: "Synchronous machines" },
        ],
      },
      {
        id: "PSYS",
        name: "Power Systems",
        topics: [
          { id: "ee-ps-gen", name: "Generation and per-unit system" },
          { id: "ee-ps-line", name: "Transmission lines and cables" },
          { id: "ee-ps-load", name: "Load flow and economic operation" },
          { id: "ee-ps-fault", name: "Symmetrical and unsymmetrical faults" },
          { id: "ee-ps-stab", name: "Stability, protection and switchgear" },
        ],
      },
      {
        id: "CSYS",
        name: "Control Systems",
        topics: [
          { id: "ee-cs-model", name: "Transfer functions and block diagrams" },
          { id: "ee-cs-time", name: "Time response and stability (Routh)" },
          { id: "ee-cs-root", name: "Root locus, Bode and Nyquist" },
          { id: "ee-cs-state", name: "State space and compensators" },
        ],
      },
      {
        id: "MEAS",
        name: "Electrical & Electronic Measurements",
        topics: [
          { id: "ee-ms-bridge", name: "Bridges and potentiometers" },
          { id: "ee-ms-inst", name: "Instrument transformers and energy meters" },
          { id: "ee-ms-elec", name: "CRO, digital meters and transducers" },
        ],
      },
      {
        id: "ADE",
        name: "Analog & Digital Electronics",
        topics: [
          { id: "ee-ade-diode", name: "Diodes, BJT and MOSFET characteristics" },
          { id: "ee-ade-op", name: "Op-amps, filters and oscillators" },
          { id: "ee-ade-dig", name: "Combinational and sequential logic" },
          { id: "ee-ade-adc", name: "ADC, DAC and logic families" },
        ],
      },
      {
        id: "PE",
        name: "Power Electronics",
        topics: [
          { id: "ee-pe-dev", name: "Power devices: diode, thyristor, MOSFET, IGBT" },
          { id: "ee-pe-rect", name: "Controlled and uncontrolled rectifiers" },
          { id: "ee-pe-chop", name: "Choppers and AC voltage controllers" },
          { id: "ee-pe-inv", name: "Inverters and basic SMPS" },
        ],
      },
    ],
  },
};

export const BRANCHES: BranchId[] = ["CS", "DA", "EEE"];

export const EXAM_ISO = "2027-02-07T09:30:00+05:30";

export const STATUS_ORDER: TopicStatus[] = [
  "not_started",
  "in_progress",
  "revised",
  "mastered",
];

export const STATUS_LABEL: Record<TopicStatus, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  revised: "Revised",
  mastered: "Mastered",
};

export function progressKey(branch: BranchId, subjectId: string, topicId: string) {
  return `${branch}_${subjectId}_${topicId}`;
}

export function subjectWeight(status: TopicStatus) {
  if (status === "in_progress") return 0.35;
  if (status === "revised") return 0.7;
  if (status === "mastered") return 1;
  return 0;
}

const q = (
  id: string,
  prompt: string,
  options: [string, string, string, string],
  answer: 0 | 1 | 2 | 3,
  explanation: string,
): QuizQuestion => ({ id, prompt, options, answer, explanation });

export const OFFLINE_BANK: Record<string, QuizQuestion[]> = {
  EM: [
    q("em1", "Eigenvalues of the matrix [[2,1],[1,2]] are:", ["1 and 3", "2 and 2", "0 and 4", "1 and 2"], 0,
      "Trace = 4 and determinant = 3, so the eigenvalues are 1 and 3."),
    q("em2", "Two fair dice are rolled. The probability that the sum is 7 is:", ["1/12", "1/6", "1/9", "5/36"], 1,
      "6 of the 36 outcomes sum to 7, so 6/36 = 1/6."),
    q("em3", "The value of the integral of x·e^x from 0 to 1 is:", ["1", "e", "e − 1", "1/2"], 0,
      "By parts: [x·e^x − e^x] from 0 to 1 = (e − e) − (0 − 1) = 1."),
  ],
  COA: [
    q("coa1", "A direct-mapped cache is 16 KB with 32-byte blocks. The number of cache lines is:", ["256", "512", "1024", "2048"], 1,
      "16384 / 32 = 512 lines."),
    q("coa2", "A 5-stage pipeline with no stalls executes 100 instructions. The number of cycles is:", ["500", "100", "104", "105"], 2,
      "Cycles = k + (n − 1) = 5 + 99 = 104."),
    q("coa3", "Cache access time is 10 ns, memory access is 100 ns, hit ratio is 0.9, and memory is accessed only after a miss. The effective access time is:", ["19 ns", "20 ns", "29 ns", "11 ns"], 1,
      "EAT = 0.9(10) + 0.1(10 + 100) = 9 + 11 = 20 ns."),
  ],
  PDS: [
    q("pds1", "The maximum number of nodes in a binary tree of height h (root at height 0) is:", ["2^h", "2^(h+1) − 1", "2^h − 1", "h + 1"], 1,
      "A full tree has 1 + 2 + … + 2^h = 2^(h+1) − 1 nodes."),
    q("pds2", "The time to build a binary heap from n elements using the bottom-up method is:", ["O(n log n)", "O(n)", "O(log n)", "O(n²)"], 1,
      "Most nodes are near the leaves and sift down very little, so the sum is O(n)."),
    q("pds3", "The inorder traversal of a binary search tree gives the keys in:", ["Ascending order", "Descending order", "Level order", "Arbitrary order"], 0,
      "Left subtree < root < right subtree, so inorder is sorted ascending."),
  ],
  CD: [
    q("cd1", "Which parser is the most powerful among these?", ["LL(1)", "SLR(1)", "LALR(1)", "CLR(1)"], 3,
      "CLR(1), the canonical LR(1) parser, accepts every language the others do (and more)."),
    q("cd2", "Type checking is done in which phase of a compiler?", ["Lexical analysis", "Syntax analysis", "Semantic analysis", "Code generation"], 2,
      "Semantic analysis checks types, scopes and declarations."),
    q("cd3", "The number of tokens in the statement  int a = b + 10;  is:", ["5", "6", "7", "8"], 2,
      "Tokens: int, a, =, b, +, 10, ; which is 7."),
  ],
  LA: [
    q("la1", "The rank of the matrix [[1,2],[2,4]] is:", ["0", "1", "2", "4"], 1,
      "Row 2 is twice row 1, so only one independent row remains."),
    q("la2", "A 3×3 matrix has eigenvalues 1, 2 and 3. Its determinant is:", ["6", "5", "1", "0"], 0,
      "The determinant is the product of the eigenvalues: 1·2·3 = 6."),
    q("la3", "A 4×6 matrix has rank 3. The dimension of its null space is:", ["1", "2", "3", "4"], 2,
      "Rank–nullity: nullity = columns − rank = 6 − 3 = 3."),
  ],
  CO: [
    q("co1", "The minimum value of f(x) = x² − 4x + 7 is:", ["3", "7", "4", "−4"], 0,
      "Minimum at x = 2, where f = 4 − 8 + 7 = 3."),
    q("co2", "The gradient of f(x, y) = x²y at the point (1, 2) is:", ["(2, 1)", "(4, 1)", "(1, 4)", "(4, 2)"], 1,
      "∇f = (2xy, x²) = (4, 1) at (1, 2)."),
    q("co3", "Gradient descent on f(x) = x² with step size 0.5 starts at x = 4. After one step, x is:", ["2", "0", "−4", "4"], 1,
      "x ← 4 − 0.5·(2·4) = 0."),
  ],
  PDA: [
    q("pda1", "The worst-case time complexity of binary search on a sorted array of n elements is:", ["O(n)", "O(log n)", "O(n log n)", "O(1)"], 1,
      "Each step halves the search range."),
    q("pda2", "The recurrence T(n) = 2T(n/2) + n solves to:", ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"], 1,
      "Master theorem case 2: n^(log₂2) = n matches f(n) = n, giving Θ(n log n)."),
    q("pda3", "Breadth-first search uses which data structure?", ["Stack", "Queue", "Heap", "Hash table"], 1,
      "A FIFO queue visits nodes level by level."),
  ],
  DBW: [
    q("dbw1", "In a star schema, the fact table contains:", ["Only descriptive attributes", "Measures and foreign keys to dimensions", "Only primary keys", "Index data"], 1,
      "Facts hold numeric measures plus foreign keys to the dimension tables."),
    q("dbw2", "Moving from city-level to country-level totals in a data cube is called:", ["Drill-down", "Roll-up", "Slice", "Pivot"], 1,
      "Roll-up aggregates up a concept hierarchy."),
    q("dbw3", "R(A, B, C) has FDs AB → C and C → B. The highest normal form of R is:", ["1NF", "2NF", "3NF", "BCNF"], 2,
      "Keys are AB and AC, so B is prime and 3NF holds. C → B violates BCNF because C is not a superkey."),
  ],
  EMF: [
    q("emf1", "The SI unit of electric flux density D is:", ["V/m", "C/m²", "A/m", "Wb/m²"], 1,
      "D is charge per unit area, in coulombs per square metre."),
    q("emf2", "Which Maxwell equation states that there are no magnetic monopoles?", ["∇·D = ρ", "∇·B = 0", "∇×E = −∂B/∂t", "∇×H = J + ∂D/∂t"], 1,
      "Gauss's law for magnetism: ∇·B = 0."),
    q("emf3", "The intrinsic impedance of free space is approximately:", ["120 Ω", "377 Ω", "50 Ω", "75 Ω"], 1,
      "η₀ = √(μ₀/ε₀) ≈ 120π ≈ 377 Ω."),
  ],
  SS: [
    q("ss1", "The Nyquist rate for the signal x(t) = cos(200πt) is:", ["100 Hz", "200 Hz", "400 Hz", "50 Hz"], 1,
      "The signal frequency is 100 Hz, so the Nyquist rate is 2 × 100 = 200 Hz."),
    q("ss2", "The Laplace transform of the unit step u(t) is:", ["1", "1/s", "s", "1/s²"], 1,
      "∫₀^∞ e^(−st) dt = 1/s."),
    q("ss3", "An LTI system has impulse response h(t) = e^(2t)u(t). It is:", ["Stable and causal", "Causal but unstable", "Non-causal but stable", "Non-causal and unstable"], 1,
      "h(t) = 0 for t < 0, so it is causal. ∫|h| diverges, so it is unstable."),
  ],
  EMC: [
    q("emc1", "The synchronous speed of a 4-pole, 50 Hz machine is:", ["3000 rpm", "1500 rpm", "1000 rpm", "750 rpm"], 1,
      "Ns = 120f/P = 120·50/4 = 1500 rpm."),
    q("emc2", "A 10 kVA, 2200/220 V transformer has a rated primary current of about:", ["4.55 A", "45.5 A", "10 A", "22 A"], 0,
      "I = 10000 / 2200 ≈ 4.55 A."),
    q("emc3", "An induction motor with synchronous speed 1500 rpm runs at 1440 rpm. Its slip is:", ["0.02", "0.04", "0.06", "0.4"], 1,
      "s = (1500 − 1440)/1500 = 0.04."),
  ],
  PSYS: [
    q("psys1", "The most common type of fault in a power system is:", ["Three-phase", "Line-to-line", "Single line-to-ground", "Double line-to-ground"], 2,
      "Single line-to-ground faults make up the large majority of faults."),
    q("psys2", "For a short transmission line with series impedance Z, the ABCD constants are:", ["A = 1, B = Z", "A = Z, B = 1", "A = 0, B = Z", "A = 1, B = 0"], 0,
      "With shunt admittance neglected: A = D = 1, B = Z, C = 0."),
    q("psys3", "At the slack bus in load-flow studies, the specified quantities are:", ["P and Q", "|V| and δ", "P and |V|", "Q and δ"], 1,
      "The slack bus fixes voltage magnitude and angle and absorbs the power mismatch."),
  ],
  MEAS: [
    q("meas1", "To extend the range of an ammeter, we connect:", ["High resistance in series", "Low resistance in parallel", "High resistance in parallel", "Low resistance in series"], 1,
      "A low-resistance shunt in parallel diverts the extra current."),
    q("meas2", "In the two-wattmeter method, at unity power factor the two readings are:", ["Equal", "One is zero", "Equal and opposite", "One is double the other"], 0,
      "At unity power factor the phase angle is 0, so W₁ = W₂ = VL·IL·cos 30°."),
    q("meas3", "An ideal voltmeter has an internal resistance of:", ["Zero", "Infinite", "Equal to the load", "Very low"], 1,
      "It must draw no current from the circuit."),
  ],
  ADE: [
    q("ade1", "An ideal inverting op-amp has Rf = 100 kΩ and Rin = 10 kΩ. Its gain is:", ["10", "−10", "−11", "11"], 1,
      "Gain = −Rf/Rin = −10."),
    q("ade2", "A full adder has A = 1, B = 1 and Cin = 1. The outputs are:", ["Sum 0, Carry 1", "Sum 1, Carry 1", "Sum 1, Carry 0", "Sum 0, Carry 0"], 1,
      "1 + 1 + 1 = 3 = binary 11, so sum = 1 and carry = 1."),
    q("ade3", "A BJT operates in the active region when:", ["Both junctions are forward biased", "Base-emitter forward, base-collector reverse", "Base-emitter reverse, base-collector forward", "Both junctions are reverse biased"], 1,
      "The active region needs a forward-biased emitter junction and a reverse-biased collector junction."),
  ],
  PE: [
    q("pe1", "An ideal buck converter has Vin = 50 V and duty ratio D = 0.4. The output voltage is:", ["20 V", "30 V", "125 V", "40 V"], 0,
      "Vout = D·Vin = 20 V."),
    q("pe2", "An ideal boost converter has Vin = 12 V and D = 0.5. The output voltage is:", ["6 V", "12 V", "24 V", "36 V"], 2,
      "Vout = Vin/(1 − D) = 24 V."),
    q("pe3", "The average output of a single-phase full-wave bridge rectifier with peak voltage Vm is:", ["Vm/π", "2Vm/π", "Vm/2", "Vm/√2"], 1,
      "Vavg = 2Vm/π ≈ 0.637 Vm."),
  ],
  DL: [
    q("dl1", "What is the minimum number of 2-input NAND gates needed to implement a 2-input XOR?", ["3", "4", "5", "6"], 1,
      "Let N = NAND(A, B). Then XOR = NAND(NAND(A, N), NAND(B, N)), which uses 4 gates."),
    q("dl2", "The expression AB + A'C + BC simplifies to:", ["AB + BC", "A'C + BC", "AB + A'C", "A + C"], 2,
      "By the consensus theorem, BC is redundant when AB and A'C are both present."),
    q("dl3", "The 8-bit two's complement representation of -42 is:", ["11010110", "11010101", "10101010", "00101010"], 0,
      "42 is 00101010. Inverting gives 11010101, and adding 1 gives 11010110."),
    q("dl4", "What is the minimum number of flip-flops needed for a mod-10 counter?", ["3", "10", "5", "4"], 3,
      "n flip-flops give at most 2^n states. 2^3 = 8 is too few, so 4 are needed."),
    q("dl5", "How many 2:1 multiplexers are needed to build an 8:1 multiplexer?", ["4", "7", "8", "3"], 1,
      "A tree of 2:1 multiplexers needs 4 + 2 + 1 = 7."),
  ],
  OS: [
    q(
      "os1",
      "A system has 3 processes, each needing a maximum of 2 units of a resource. What is the minimum number of resource units that guarantees deadlock freedom?",
      ["3", "4", "5", "6"],
      1,
      "With 3 processes and max need 2, 4 units is enough: even if each holds 1, one more unit lets some process finish and release its units (Banker's / pigeonhole).",
    ),
    q(
      "os2",
      "Which page replacement policy can suffer from Belady's anomaly?",
      ["LRU", "Optimal", "FIFO", "LFU"],
      2,
      "FIFO can increase page faults when the number of frames increases. LRU and Optimal do not exhibit Belady's anomaly.",
    ),
    q(
      "os3",
      "A binary semaphore is initialized to 1. Two processes execute wait(); critical section; signal(). This implements:",
      ["Deadlock by construction", "Mutual exclusion", "Busy waiting only", "Priority inversion"],
      1,
      "A binary semaphore starting at 1 is the classic mutex: only one process can pass wait() at a time.",
    ),
    q(
      "os4",
      "In round-robin scheduling, increasing the time quantum toward infinity makes the policy behave like:",
      ["SJF", "FCFS", "SRTF", "Multilevel feedback"],
      1,
      "A very large quantum lets each process run to completion before the next, which is FCFS order.",
    ),
    q(
      "os5",
      "Thrashing occurs when:",
      [
        "The CPU is idle because of too few ready processes",
        "The degree of multiprogramming is so high that paging dominates useful work",
        "A deadlock cycle exists in the wait-for graph",
        "Disk scheduling uses SCAN instead of SSTF",
      ],
      1,
      "Thrashing is when the working sets do not fit in memory, so the system spends most time paging.",
    ),
  ],
  ALGO: [
    q(
      "al1",
      "The worst-case time of building a binary heap from n elements with the linear-time method is:",
      ["O(n log n)", "O(n)", "O(log n)", "O(n²)"],
      1,
      "Heapify bottom-up sums O(h) over nodes and totals Θ(n), not Θ(n log n).",
    ),
    q(
      "al2",
      "Dijkstra's algorithm requires edge weights to be:",
      ["Negative or zero", "Non-negative", "Integers only", "Unique"],
      1,
      "With a negative edge, the greedy settled-distance invariant can fail. Use Bellman-Ford instead.",
    ),
    q(
      "al3",
      "Master theorem: T(n) = 2T(n/2) + n. The solution is:",
      ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"],
      1,
      "a = 2, b = 2, f(n) = n = Θ(n^{log_b a}). Case 2 gives Θ(n log n).",
    ),
    q(
      "al4",
      "The minimum number of comparisons to find both min and max of n elements is about:",
      ["2n", "n − 1", "⌈3n/2⌉ − 2", "n log n"],
      2,
      "Pair elements, compare within pairs, then track min and max. About 3n/2 − 2 comparisons.",
    ),
    q(
      "al5",
      "A problem is NP-complete if it is in NP and:",
      [
        "It can be solved in polynomial time",
        "Every problem in NP reduces to it in polynomial time",
        "It is undecidable",
        "It has a greedy algorithm",
      ],
      1,
      "NP-complete means in NP and NP-hard: every language in NP polynomial-time reduces to it.",
    ),
  ],
  DB: [
    q(
      "db1",
      "A relation is in BCNF if for every non-trivial FD X → A:",
      ["X is a prime attribute", "X is a superkey", "A is prime", "X is a candidate key of a subset"],
      1,
      "BCNF requires every determinant of a non-trivial FD to be a superkey. 3NF allows a prime attribute on the right.",
    ),
    q(
      "db2",
      "Which isolation anomaly does REPEATABLE READ still allow in classic SQL?",
      ["Dirty read", "Non-repeatable read", "Phantom read", "Lost update of uncommitted data"],
      2,
      "Repeatable read prevents dirty and non-repeatable reads. Phantoms (new rows matching a predicate) need serializable.",
    ),
    q(
      "db3",
      "Given R(A,B,C) with FDs A → B and B → C, the highest normal form of R is:",
      ["1NF only", "2NF but not 3NF", "3NF but not BCNF", "BCNF"],
      1,
      "Candidate key is A. B → C is transitive, so not 3NF. No partial dependency on a composite key, so 2NF holds if we treat A as the sole key.",
    ),
    q(
      "db4",
      "A B+ tree of order d stores keys only in:",
      ["Internal nodes", "Leaf nodes, with leaves linked", "The root only", "Both, unsorted"],
      1,
      "In a B+ tree all data keys live in the leaves, which form a linked sequence for range scans. Internal nodes hold separators.",
    ),
    q(
      "db5",
      "The SQL clause that removes duplicate rows from a result is:",
      ["UNIQUE", "DISTINCT", "GROUP", "EXCEPT ALL"],
      1,
      "SELECT DISTINCT removes duplicate tuples from the projection. GROUP BY also collapses rows but by grouping keys.",
    ),
  ],
  CN: [
    q(
      "cn1",
      "In a classless address 172.16.10.0/26, the number of usable host addresses is:",
      ["62", "64", "30", "126"],
      0,
      "A /26 has 6 host bits: 64 addresses, minus network and broadcast, so 62 usable hosts.",
    ),
    q(
      "cn2",
      "TCP slow start increases the congestion window:",
      ["Linearly from the start", "Exponentially until the threshold", "Only after a timeout", "By the advertised window"],
      1,
      "Slow start grows cwnd by one MSS per ACK, which is exponential per RTT, until ssthresh.",
    ),
    q(
      "cn3",
      "The minimum Hamming distance to detect up to s errors and correct up to t errors must be at least:",
      ["s + t", "s + t + 1", "2t + 1", "max(s+1, 2t+1) when s ≥ t"],
      3,
      "Detection of s errors needs distance s+1; correction of t needs 2t+1. Both require distance at least max(s+1, 2t+1), and typically s ≥ t.",
    ),
    q(
      "cn4",
      "Which protocol resolves an IP address to a MAC address on a LAN?",
      ["DNS", "ARP", "RARP only", "ICMP redirect"],
      1,
      "ARP maps IPv4 to a link-layer address. DNS maps names to IP addresses.",
    ),
    q(
      "cn5",
      "Stop-and-wait with a 1-bit sequence number can:",
      [
        "Pipeline unlimited frames",
        "Distinguish a new frame from a retransmission",
        "Use selective repeat",
        "Avoid timeouts",
      ],
      1,
      "Alternating 0/1 sequence numbers let the receiver tell a fresh frame from a duplicate of the previous one.",
    ),
  ],
  TOC: [
    q(
      "toc1",
      "The language { a^n b^n | n ≥ 0 } is:",
      ["Regular", "Context-free but not regular", "Context-sensitive but not CF", "Recursive but not CS"],
      1,
      "A PDA can push a's and pop on b's. The pumping lemma for regular languages shows it is not regular.",
    ),
    q(
      "toc2",
      "Every NFA has an equivalent DFA. The DFA may have up to how many states if the NFA has n states?",
      ["n", "n²", "2^n", "n!"],
      2,
      "The subset construction uses one DFA state per subset of NFA states, so at most 2^n states.",
    ),
    q(
      "toc3",
      "Which problem is undecidable?",
      [
        "Emptiness of a DFA",
        "Whether two DFAs accept the same language",
        "Whether a Turing machine halts on a given input",
        "Membership for a CFG",
      ],
      2,
      "The halting problem is the canonical RE-complete undecidable problem. DFA equivalence and CFG membership are decidable.",
    ),
    q(
      "toc4",
      "A grammar with productions of the form A → BC or A → a (plus S → ε) is in:",
      ["Greibach normal form", "Chomsky normal form", "Left-linear form", "Operator precedence"],
      1,
      "Chomsky normal form restricts right-hand sides to two variables or a single terminal.",
    ),
    q(
      "toc5",
      "Regular languages are closed under:",
      ["Intersection and complement", "Only union", "Only homomorphism", "Nothing"],
      0,
      "Regular languages are closed under union, intersection, complement, concatenation, star and homomorphism.",
    ),
  ],
  ML: [
    q(
      "ml1",
      "L2 regularization primarily:",
      [
        "Sets some weights exactly to zero",
        "Shrinks weights toward zero to reduce variance",
        "Increases model bias to zero",
        "Removes features before training",
      ],
      1,
      "The squared penalty pulls weights toward zero (weight decay). L1 is the penalty that can zero coefficients.",
    ),
    q(
      "ml2",
      "A model with low training error and high test error is typically:",
      ["Underfitting", "Overfitting", "Well calibrated", "Unbiased and low variance"],
      1,
      "A large train–test gap is the signature of high variance / overfitting.",
    ),
    q(
      "ml3",
      "For binary classification, precision is:",
      ["TP / (TP + FN)", "TP / (TP + FP)", "TN / (TN + FP)", "(TP + TN) / all"],
      1,
      "Precision is the fraction of predicted positives that are correct. Recall is TP / (TP + FN).",
    ),
    q(
      "ml4",
      "k-means minimizes:",
      [
        "Within-cluster sum of squared distances to centroids",
        "Silhouette score directly",
        "Cross-entropy",
        "A margin around support vectors",
      ],
      0,
      "Lloyd's algorithm alternates assignment and centroid updates to reduce within-cluster SSE. It can stop at a local minimum.",
    ),
    q(
      "ml5",
      "PCA finds directions that:",
      [
        "Maximize class separation",
        "Maximize captured variance under orthogonality",
        "Minimize reconstruction only of outliers",
        "Are always the class means",
      ],
      1,
      "Principal components are orthogonal directions of maximum variance, equivalent to the top eigenvectors of the covariance.",
    ),
  ],
  AI: [
    q(
      "ai1",
      "A* is optimal when the heuristic is:",
      ["Any positive function", "Admissible (and consistent for graph search)", "Inadmissible", "Zero everywhere only"],
      1,
      "An admissible heuristic never overestimates cost-to-go, so A* returns an optimal path. Consistency matters for graph-search reopening.",
    ),
    q(
      "ai2",
      "Breadth-first search is complete on a finite branching factor when step costs are:",
      ["Negative", "Uniform and positive", "Zero only", "Unbounded below"],
      1,
      "BFS (uniform step cost) expands by depth and finds a shallowest goal. Negative costs break ordinary shortest-path search.",
    ),
    q(
      "ai3",
      "Minimax with alpha-beta pruning, in the best move order, examines about:",
      ["The same nodes as minimax", "O(b^{d/2}) instead of O(b^d)", "Only the leaves", "A constant number of nodes"],
      1,
      "Perfect ordering lets alpha-beta roughly double the searchable depth: effective branching factor sqrt(b).",
    ),
    q(
      "ai4",
      "In propositional resolution, a clause and its complement resolve to:",
      ["The empty clause only if both are unit", "A new clause with complementary literals removed", "Always true", "A Horn clause"],
      1,
      "Resolution cancels one complementary pair and unions the remaining literals.",
    ),
    q(
      "ai5",
      "Bayes' rule computes P(cause | evidence) from:",
      [
        "Only the prior",
        "The likelihood, the prior, and the evidence probability",
        "The joint of unrelated variables",
        "A uniform distribution always",
      ],
      1,
      "P(H|E) = P(E|H) P(H) / P(E). The denominator is the marginal of the evidence.",
    ),
  ],
  PS: [
    q(
      "ps1",
      "If events A and B are independent, P(A ∩ B) equals:",
      ["P(A) + P(B)", "P(A) P(B)", "P(A | B)", "0"],
      1,
      "Independence means the joint factors into the product of the marginals.",
    ),
    q(
      "ps2",
      "For a fair coin, the variance of a single Bernoulli trial with p = 0.5 is:",
      ["0.25", "0.5", "1", "0"],
      0,
      "Var(X) = p(1 − p) = 0.5 × 0.5 = 0.25.",
    ),
    q(
      "ps3",
      "The Central Limit Theorem says the sample mean of i.i.d. finite-variance variables is approximately:",
      ["Uniform for large n", "Normal for large n", "Exponential", "Poisson always"],
      1,
      "The standardized sample mean converges in distribution to a standard normal.",
    ),
    q(
      "ps4",
      "A 95% confidence interval for a mean, under known variance, uses roughly which z critical value?",
      ["1.28", "1.64", "1.96", "2.58"],
      2,
      "The two-sided 95% normal critical value is about 1.96. 2.58 is the 99% value.",
    ),
    q(
      "ps5",
      "If Cov(X, Y) = 0, then X and Y are:",
      ["Always independent", "Uncorrelated, but not necessarily independent", "Identical", "Mutually exclusive"],
      1,
      "Zero covariance means uncorrelated. Independence implies zero covariance, not the converse.",
    ),
  ],
  EC: [
    q(
      "ec1",
      "Thevenin's theorem replaces a linear network at two terminals by:",
      [
        "A current source in parallel with a resistor",
        "A voltage source in series with a resistor",
        "Only a resistor",
        "A dependent source only",
      ],
      1,
      "Thevenin: Vth in series with Rth. Norton is the current-source dual.",
    ),
    q(
      "ec2",
      "At resonance, a series RLC circuit has impedance equal to:",
      ["jωL", "R", "1/(jωC)", "Zero"],
      1,
      "The inductive and capacitive reactances cancel, leaving the resistance.",
    ),
    q(
      "ec3",
      "The time constant of a series RC circuit is:",
      ["R/C", "RC", "1/RC", "C/R"],
      1,
      "The natural response decays as e^{−t/RC}, so τ = RC.",
    ),
    q(
      "ec4",
      "Superposition applies to:",
      [
        "Power in a resistor with two sources",
        "Voltages and currents in linear circuits",
        "Any circuit with diodes",
        "Energy stored, by adding source energies",
      ],
      1,
      "Superposition holds for linear responses (v, i), not for power, which is quadratic.",
    ),
    q(
      "ec5",
      "Maximum power is transferred to a resistive load when the load equals:",
      ["Zero", "The Thevenin resistance", "Twice Rth", "Open circuit"],
      1,
      "For a resistive source, P_L is maximum at R_L = R_th, and the efficiency is then 50%.",
    ),
  ],
  CSYS: [
    q(
      "ct1",
      "A system with all poles in the open left half-plane is:",
      ["Marginally stable", "Unstable", "Asymptotically stable", "Oscillatory only"],
      2,
      "Strictly negative real parts of poles give a decaying natural response: BIBO / asymptotic stability for LTI systems.",
    ),
    q(
      "ct2",
      "For a second-order system, damping ratio ζ = 0 means the step response is:",
      ["Overdamped", "Critically damped", "Undamped sustained oscillation", "Unstable exponential"],
      2,
      "ζ = 0 places poles on the imaginary axis, so the natural response is a sustained sinusoid.",
    ),
    q(
      "ct3",
      "The Routh array indicates instability when:",
      [
        "All first-column entries are positive",
        "A first-column sign change occurs",
        "A row is all zeros only in the s^0 row and is fixed",
        "The gain is unity",
      ],
      1,
      "Each sign change in the first column counts a right half-plane pole.",
    ),
    q(
      "ct4",
      "Gain margin is the amount by which the gain can be increased before instability, measured at:",
      ["The phase crossover frequency", "The gain crossover frequency", "ω = 0", "The resonant peak only"],
      0,
      "Phase crossover is where angle is −180°. Gain margin uses the magnitude there. Phase margin uses the gain crossover.",
    ),
    q(
      "ct5",
      "A PI controller adds a pole at the origin, which typically:",
      [
        "Removes steady-state error to a step and slows the response",
        "Increases steady-state error",
        "Cancels all zeros",
        "Makes the type decrease by one",
      ],
      0,
      "Integral action raises system type by one, driving step error to zero, at the cost of phase lag.",
    ),
  ],
  GA: [
    q(
      "ga1",
      "A train 150 m long passes a pole in 10 s. Its speed in km/h is:",
      ["36", "54", "15", "90"],
      1,
      "Speed = 150/10 = 15 m/s = 15 × 18/5 = 54 km/h.",
    ),
    q(
      "ga2",
      "If 20% of a number is 48, the number is:",
      ["96", "240", "192", "120"],
      1,
      "0.2x = 48 ⇒ x = 240.",
    ),
    q(
      "ga3",
      "The next number in 2, 6, 12, 20, 30, … is:",
      ["40", "42", "36", "48"],
      1,
      "Differences are 4, 6, 8, 10, so the next difference is 12: 30 + 12 = 42. Also n(n+1).",
    ),
    q(
      "ga4",
      "Choose the word closest in meaning to 'ephemeral':",
      ["Permanent", "Short-lived", "Heavy", "Transparent"],
      1,
      "Ephemeral means lasting for a very short time.",
    ),
    q(
      "ga5",
      "A cube's side is doubled. Its volume becomes:",
      ["2 times", "4 times", "6 times", "8 times"],
      3,
      "Volume scales with the cube of the linear dimensions: 2³ = 8.",
    ),
  ],
};

export const FLASHCARDS: Record<BranchId, Flashcard[]> = {
  CS: [
    { id: "c1", subject: "Algorithms", front: "Master theorem case 2", back: "If f(n) = Θ(n^{log_b a} log^k n), k ≥ 0, then T(n) = Θ(n^{log_b a} log^{k+1} n). For f(n) = Θ(n^{log_b a}), T = Θ(n^{log_b a} log n)." },
    { id: "c2", subject: "OS", front: "Deadlock: four Coffman conditions", back: "Mutual exclusion, hold and wait, no preemption, circular wait. Breaking any one prevents deadlock." },
    { id: "c3", subject: "OS", front: "Page fault service (approx.)", back: "Effective access time ≈ (1 − p)·memory + p·(page fault service). A small p still dominates if disk service is milliseconds." },
    { id: "c4", subject: "DB", front: "3NF vs BCNF", back: "3NF: for X → A, X is a superkey or A is prime. BCNF drops the prime-attribute exception: X must be a superkey." },
    { id: "c5", subject: "CN", front: "TCP congestion", back: "Slow start: cwnd doubles per RTT. Congestion avoidance: +1 MSS per RTT. Timeout: ssthresh = cwnd/2, cwnd = 1." },
    { id: "c6", subject: "TOC", front: "Pumping lemma (regular)", back: "For |w| ≥ p, w = xyz with |xy| ≤ p, |y| ≥ 1, and xy^k z is in the language for all k ≥ 0." },
    { id: "c7", subject: "COA", front: "Pipeline speedup", back: "Ideal speedup with k stages is k. Actual speedup = time_nonpipe / time_pipe, reduced by stalls and hazards." },
    { id: "c8", subject: "Algorithms", front: "Sorting lower bound", back: "Comparison sorting is Ω(n log n) in the worst case (decision tree with n! leaves)." },
    { id: "c9", subject: "Digital Logic", front: "MUX as a universal block", back: "A 2^n : 1 multiplexer implements any n-variable Boolean function by tying data inputs to 0, 1, or a variable." },
    { id: "c10", subject: "CN", front: "Subnet usable hosts", back: "For prefix /p on IPv4, host bits h = 32 − p, usable = 2^h − 2 (except /31 point-to-point)." },
  ],
  DA: [
    { id: "d1", subject: "Probability", front: "Bayes", back: "P(H|E) = P(E|H) P(H) / P(E). P(E) = Σ P(E|H_i) P(H_i) over a partition." },
    { id: "d2", subject: "Probability", front: "Bernoulli variance", back: "If X ∈ {0,1} with P(X=1)=p, then E[X]=p and Var(X)=p(1−p)." },
    { id: "d3", subject: "Linear Algebra", front: "Eigenvalue equation", back: "Av = λv, v ≠ 0. λ are roots of det(A − λI) = 0. Symmetric real A has real eigenvalues and an orthonormal eigenbasis." },
    { id: "d4", subject: "Optimization", front: "Gradient descent step", back: "x ← x − η ∇f(x). For convex f with Lipschitz gradient L, η < 2/L converges. Too large η diverges." },
    { id: "d5", subject: "ML", front: "Bias–variance", back: "Expected test error ≈ bias² + variance + noise. Complex models cut bias and raise variance." },
    { id: "d6", subject: "ML", front: "Precision and recall", back: "Precision = TP/(TP+FP). Recall = TP/(TP+FN). F1 = 2PR/(P+R)." },
    { id: "d7", subject: "AI", front: "Admissible heuristic", back: "h(n) ≤ true cost-to-go for every n. A* with an admissible heuristic is optimal (tree search)." },
    { id: "d8", subject: "ML", front: "Logistic regression", back: "P(y=1|x) = σ(w·x + b), σ(z)=1/(1+e^{−z}). Train by minimizing cross-entropy, often with L2." },
    { id: "d9", subject: "DB", front: "Star schema", back: "A fact table of measures joined to denormalized dimension tables. Typical warehouse shape for OLAP." },
    { id: "d10", subject: "Linear Algebra", front: "Least squares", back: "Minimize ||Ax − b||₂. Normal equations: AᵀA x = Aᵀb, when A has full column rank." },
  ],
  EEE: [
    { id: "e1", subject: "Circuits", front: "Thevenin / Norton", back: "Vth in series with Rth, or In = Vth/Rth in parallel with Rth. Rth is the resistance seen with independent sources killed." },
    { id: "e2", subject: "Circuits", front: "Series resonance", back: "ω0 = 1/√(LC). At resonance Z = R, current is maximum, power factor is unity." },
    { id: "e3", subject: "Signals", front: "Sampling theorem", back: "A band-limited signal with highest frequency f_m is recoverable if fs > 2 f_m (Nyquist rate)." },
    { id: "e4", subject: "Control", front: "Second-order prototype", back: "ωn² / (s² + 2ζωn s + ωn²). ζ<1 underdamped, ζ=1 critical, ζ>1 overdamped. Settling ≈ 4/(ζωn)." },
    { id: "e5", subject: "Machines", front: "Transformer EMF", back: "E = 4.44 f N Φ_max. Voltage ratio ≈ turns ratio on no load. Copper loss ∝ I², core loss roughly constant." },
    { id: "e6", subject: "Machines", front: "Induction motor slip", back: "s = (Ns − N)/Ns. Rotor frequency = s·f. Torque peaks near a slip set by rotor resistance." },
    { id: "e7", subject: "Power", front: "Per-unit", back: "pu = actual / base. Changing the base: pu_new = pu_old × (Sbase_old/Sbase_new) × (Vbase_new/Vbase_old)² for impedance." },
    { id: "e8", subject: "Power electronics", front: "Buck converter (ideal, CCM)", back: "Vout / Vin = D, the switch duty ratio. Inductor current rises while the switch is on." },
    { id: "e9", subject: "EMF", front: "Maxwell (point form, sketch)", back: "∇·D = ρv, ∇·B = 0, ∇×E = −∂B/∂t, ∇×H = J + ∂D/∂t." },
    { id: "e10", subject: "Analog", front: "Ideal op-amp (negative feedback)", back: "Input currents ≈ 0, differential input voltage ≈ 0 (virtual short). Closed-loop gain set by the feedback network." },
  ],
};

export function pickOffline(subjectId: string, count = 5): QuizQuestion[] {
  const pool = OFFLINE_BANK[subjectId] ?? OFFLINE_BANK.GA;
  return pool.slice(0, count);
}
