// Builds maths.html (the maths foundations page) from the topic data below.
// Edit the data, then run:  node build-maths.js
const fs = require("fs"), path = require("path");
const KA = "https://www.khanacademy.org/math/";

// Each topic: id, t (title), h (hours), k (what to know, HTML), l (links: [kind, title, url]),
// q (practice: [question HTML, answer HTML]), c (optional code task, HTML)
const LV = [
{t:"Level 1: Foundations",w:"8–10 h",i:"The basic algebra that every later video assumes you already know.",T:[
{id:"1.1",t:"Order of operations, negative numbers, fractions",h:2,
 k:["Order: Brackets, then Powers, then × and ÷ (left to right), then + and − (left to right). Often remembered as BODMAS or PEMDAS.",
 "Signs: (−) × (−) = (+); (−) × (+) = (−). Subtracting a negative is adding: 5 − (−2) = 7.",
 "Careful: −2² means −(2²) = −4, but (−2)² = 4.",
 "Fractions: to add, use a common denominator. To multiply, multiply tops and bottoms. To divide, multiply by the flipped fraction."],
 l:[["watch","Khan Academy: Arithmetic properties (order of operations)",KA+"pre-algebra/pre-algebra-arith-prop"],
 ["watch","Khan Academy: Negative numbers",KA+"pre-algebra/pre-algebra-negative-numbers"],
 ["watch","Khan Academy: Fractions",KA+"pre-algebra/pre-algebra-fractions"]],
 q:[["3 + 4 × 2","11 (multiply first)"],["(−3) × (−4) − 5","7"],["−2² and (−2)²","−4 and 4"],["2/3 + 1/4","8/12 + 3/12 = 11/12"],["(3/4) ÷ (1/2)","3/4 × 2/1 = 6/4 = 3/2"]]},
{id:"1.2",t:"Variables and solving equations",h:1.5,
 k:["A variable is a letter standing for a number.","Solve by doing the same thing to both sides until the variable is alone.",
 "You will often rearrange formulas, e.g. make w the subject of y = wx + b."],
 l:[["watch","Khan Academy: Solving equations and inequalities",KA+"algebra/x2f8bb11595b61c86:solve-equations-inequalities"]],
 q:[["3x + 2 = 11","x = 3"],["5 − 2x = 1","−2x = −4, so x = 2"],["x/4 + 1 = 3","x/4 = 2, so x = 8"],["Make w the subject: y = wx + b","w = (y − b) / x"]]},
{id:"1.3",t:"Functions, graphs and slope",h:1.5,
 k:["A function f(x) is a rule: put x in, get one output out.","A straight line is y = mx + b, where m is the slope and b is where it crosses the y-axis.",
 "Slope = rise / run = (y₂ − y₁) / (x₂ − x₁). It measures how fast y changes as x changes, which is the idea behind derivatives.",
 "Composition f(g(x)) means apply g first, then f. This is the idea behind the chain rule."],
 l:[["watch","Khan Academy: Functions",KA+"algebra/x2f8bb11595b61c86:functions"],
 ["watch","Khan Academy: Linear equations and graphs (slope)",KA+"algebra/x2f8bb11595b61c86:linear-equations-graphs"]],
 q:[["f(x) = 2x + 1. Find f(3).","7"],["Slope of the line through (1, 2) and (3, 8)","(8 − 2)/(3 − 1) = 3"],["Equation of the line with slope 3 through (1, 2)","2 = 3·1 + b, so b = −1, giving y = 3x − 1"],
 ["g(x) = x². Find g(−3).","9"],["With f(x) = 2x + 1 and g(x) = x², find f(g(2)).","g(2) = 4, f(4) = 9"]]},
{id:"1.4",t:"Exponents and powers",h:1.5,
 k:["x<sup>a</sup> · x<sup>b</sup> = x<sup>a+b</sup>","(x<sup>a</sup>)<sup>b</sup> = x<sup>a·b</sup>","x⁰ = 1 (for any x ≠ 0)","x<sup>−a</sup> = 1 / x<sup>a</sup>","x<sup>1/2</sup> = √x, and x<sup>1/n</sup> is the n-th root",
 "Scientific notation: 1e-3 = 10⁻³ = 0.001. Learning rates are written like this."],
 l:[["watch","Khan Academy: Rational exponents and radicals",KA+"algebra/x2f8bb11595b61c86:rational-exponents-radicals"]],
 q:[["2³ · 2⁴","2⁷ = 128"],["(3²)³","3⁶ = 729"],["5⁰","1"],["2⁻³","1/8 = 0.125"],["16<sup>1/2</sup>","4"],["8<sup>2/3</sup>","(8<sup>1/3</sup>)² = 2² = 4"],["Write 3e-4 as a decimal","0.0003"]]},
{id:"1.5",t:"Logarithms",h:1.5,
 k:["log<sub>b</sub>(x) = y means b<sup>y</sup> = x. A log asks: what power do I raise b to, to get x?",
 "log(a·b) = log a + log b. Logs turn multiplication into addition.","log(a/b) = log a − log b, and log(a<sup>n</sup>) = n·log a",
 "log(1) = 0. The log of a number between 0 and 1 is <b>negative</b>. This is why cross-entropy loss has a minus sign.",
 "ln means log base e (the natural log). In ML, “log” almost always means ln."],
 l:[["watch","Khan Academy: Logarithms (Algebra 2)",KA+"algebra2/x2ec2f6f830c9fb89:logs"]],
 q:[["log₂ 8","3, because 2³ = 8"],["log₁₀ 1000","3"],["log₂ (1/4)","−2"],["ln 1","0"],["log₁₀ 2 + log₁₀ 5","log₁₀ 10 = 1"],["Is ln(0.5) positive or negative?","Negative (about −0.693), because 0.5 is less than 1"]]},
{id:"1.6",t:"The number e and e<sup>x</sup>",h:1,
 k:["e ≈ 2.718. It appears naturally in growth and in calculus.","e<sup>x</sup> is <b>always positive</b>, even for very negative x. Softmax relies on this.",
 "e⁰ = 1, and e<sup>a</sup> · e<sup>b</sup> = e<sup>a+b</sup>","ln undoes e<sup>x</sup>: ln(e<sup>x</sup>) = x and e<sup>ln x</sup> = x"],
 l:[["watch","Khan Academy search: the constant e","https://www.khanacademy.org/search?page_search_query=the%20constant%20e"],
 ["do","Python: <code>import math</code>, then try <code>math.exp(1)</code>, <code>math.exp(-100)</code>, <code>math.log(math.e)</code>",""]],
 q:[["e⁰","1"],["ln(e⁵)","5"],["Is e<sup>−100</sup> positive, zero or negative?","Positive, but tiny (about 3.7 × 10⁻⁴⁴)"],["e² · e³","e⁵"],["Roughly, e¹ and e²","2.718 and 7.389"]]},
{id:"1.7",t:"Summation notation (Σ)",h:1,
 k:["Σ<sub>i=1</sub><sup>n</sup> x<sub>i</sub> means x₁ + x₂ + … + x<sub>n</sub>. The Σ is just a loop that adds things up.",
 "Mean: (1/n) Σ x<sub>i</sub>. Dot product: Σ a<sub>i</sub>b<sub>i</sub>. You will see both everywhere."],
 l:[["watch","Khan Academy search: summation notation","https://www.khanacademy.org/search?page_search_query=summation%20notation"]],
 q:[["Σ<sub>i=1</sub><sup>4</sup> i","1 + 2 + 3 + 4 = 10"],["Σ<sub>i=1</sub><sup>3</sup> i²","1 + 4 + 9 = 14"],["x = [2, 4, 6]. Compute (1/3) Σ x<sub>i</sub>.","12/3 = 4"],["a = [1, 2, 3], b = [4, 5, 6]. Compute Σ a<sub>i</sub>b<sub>i</sub>.","4 + 10 + 18 = 32"]],
 c:"Write Σ<sub>i=1</sub><sup>100</sup> i as a Python <code>for</code> loop, then as <code>sum(range(1, 101))</code>. Both should give 5050."}
]},
{t:"Level 2: Linear algebra",w:"about 3 h of video + practice",i:"Data, embeddings and model weights are all vectors and matrices. This is the most-used maths in the whole course.",T:[
{id:"2.1",t:"Vectors",h:1.5,
 k:["A vector is a list of numbers, e.g. [3, 4]. You can also picture it as an arrow.","Add element by element: [1, 2] + [3, −1] = [4, 1]",
 "Multiply by a number (scale): 3·[2, −1] = [6, −3]","Length (norm): ‖v‖ = √(Σ v<sub>i</sub>²)",
 "In AI, an embedding is a vector, often with 384–3072 numbers."],
 l:[["watch","3Blue1Brown: Vectors (Essence of Linear Algebra, ch. 1)","https://www.3blue1brown.com/lessons/vectors"],
 ["do","NumPy: the absolute basics for beginners (arrays section)","https://numpy.org/doc/stable/user/absolute_beginners.html"]],
 q:[["[1, 2] + [3, −1]","[4, 1]"],["3 · [2, −1, 0]","[6, −3, 0]"],["‖[3, 4]‖","√(9 + 16) = 5"],["‖[1, 2, 2]‖","√9 = 3"]],
 c:"<pre>import numpy as np\na = np.array([3, 4])\nprint(a + np.array([1, 1]), 2 * a, np.linalg.norm(a))</pre>Predict the output before you run it."},
{id:"2.2",t:"Linear combinations, span and basis",h:1,
 k:["A linear combination is scaling vectors and adding them: 2·u + 3·v.","The span is every vector you can reach that way.",
 "Two vectors pointing in the same direction (one is a multiple of the other) cannot span a 2D plane.","A basis is a minimal set of vectors that spans the space, e.g. [1, 0] and [0, 1]."],
 l:[["watch","3Blue1Brown: Linear combinations, span and basis vectors (ch. 2)","https://www.3blue1brown.com/lessons/span"]],
 q:[["2·[1, 0] + 3·[0, 1]","[2, 3]"],["Write [5, −2] using [1, 0] and [0, 1].","5·[1, 0] − 2·[0, 1]"],["Do [1, 2] and [2, 4] span the whole 2D plane?","No. [2, 4] = 2·[1, 2], so both point along the same line."]]},
{id:"2.3",t:"Matrices and matrix × vector",h:1.5,
 k:["A matrix is a grid of numbers with shape (rows × columns).","Matrix × vector: each output entry is (a row of the matrix) · (the vector).",
 "A matrix transforms vectors: it can rotate, stretch or squash them. A neural-network layer is a matrix that transforms its input.",
 "Shapes: an (m×n) matrix times an n-vector gives an m-vector. The n's must match."],
 l:[["watch","3Blue1Brown: Linear transformations and matrices (ch. 3)","https://www.3blue1brown.com/lessons/linear-transformations"]],
 q:[["[[1, 2], [3, 4]] · [5, 6]","[1·5 + 2·6, 3·5 + 4·6] = [17, 39]"],["[[2, 0], [0, 2]] · [x, y]","[2x, 2y]: it doubles every vector"],
 ["[[1, 0], [0, 1]] · v","v (this is the identity matrix)"],["A (3×2) matrix times a 2-vector gives what shape?","A 3-vector"]]},
{id:"2.4",t:"Matrix multiplication and shapes",h:2,
 k:["(m×n) · (n×p) = (m×p). The inner numbers must match; the outer numbers give the result's shape.",
 "Entry (i, j) of AB = (row i of A) · (column j of B).","Order matters: AB is usually not equal to BA.",
 "In code: <code>A @ B</code> in NumPy and PyTorch. Checking <code>.shape</code> catches most bugs."],
 l:[["watch","3Blue1Brown: Matrix multiplication as composition (ch. 4)","https://www.3blue1brown.com/lessons/matrix-multiplication"],
 ["do","NumPy beginners guide: “Basic array operations” and “Transposing and reshaping”","https://numpy.org/doc/stable/user/absolute_beginners.html"]],
 q:[["A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]. Compute AB.","[[19, 22], [43, 50]]"],["Same A and B. Compute BA. Is it equal to AB?","[[23, 34], [31, 46]]. No, the order matters."],
 ["Shape of (4×3) · (3×2)","(4×2)"],["Can you multiply (2×3) · (2×3)?","No: the inner sizes (3 and 2) do not match"],
 ["A batch of 32 images, each 784 numbers (32×784), times weights W (784×128). Output shape?","(32×128): 32 images, each now 128 numbers"]],
 c:"<pre>import numpy as np\nA = np.array([[1, 2], [3, 4]]); B = np.array([[5, 6], [7, 8]])\nprint(A @ B); print(B @ A)\nX = np.random.rand(32, 784); W = np.random.rand(784, 128)\nprint((X @ W).shape)</pre>Then try <code>W @ X</code> and read the error message."},
{id:"2.5",t:"Dot product",h:1,
 k:["a · b = Σ a<sub>i</sub>b<sub>i</sub>, a single number.","Geometric meaning: a · b = ‖a‖ ‖b‖ cos θ, where θ is the angle between them.",
 "Positive means a similar direction, 0 means perpendicular (unrelated), negative means opposite.",
 "This one idea powers vector search (RAG) and attention in transformers."],
 l:[["watch","3Blue1Brown: Dot products and duality (ch. 9)","https://www.3blue1brown.com/lessons/dot-products"]],
 q:[["[1, 2, 3] · [4, 5, 6]","4 + 10 + 18 = 32"],["[1, 0] · [0, 1]. What does the answer tell you?","0: the vectors are perpendicular"],["[1, 1] · [−1, −1]","−2: they point in opposite directions"]],
 c:"Compute <code>np.dot(a, b)</code> and <code>a @ b</code> for a = [1, 2, 3], b = [4, 5, 6]. Both should give 32."}
]},
{t:"Level 3: Calculus",w:"about 3 h of video + practice",i:"Training a model means finding the weights where the loss is lowest. Derivatives tell you which way is downhill.",T:[
{id:"3.1",t:"The derivative as a rate of change",h:1.5,
 k:["The derivative f′(x) is the slope of f at a point: how much f changes per tiny change in x.",
 "Definition: f′(x) ≈ (f(x + h) − f(x)) / h for a very small h.","f′ = 0 at the bottom of a valley (a minimum). Training searches for low points like this."],
 l:[["watch","3Blue1Brown: The essence of calculus (ch. 1)","https://www.3blue1brown.com/lessons/essence-of-calculus"],
 ["watch","3Blue1Brown: The paradox of the derivative (ch. 2)","https://www.3blue1brown.com/lessons/derivatives"]],
 q:[["Estimate the derivative of f(x) = x² at x = 3 using h = 0.001.","(3.001² − 9)/0.001 = (9.006001 − 9)/0.001 = 6.001, so about 6"],
 ["A car's position is s(t) = t². What is its speed at t = 3?","s′(t) = 2t, so 6"]],
 c:"Write <code>def deriv(f, x, h=1e-5): return (f(x+h) - f(x)) / h</code> and test it on x², x³ and <code>math.exp</code> at a few points."},
{id:"3.2",t:"Derivative rules",h:2,
 k:["Power rule: d/dx x<sup>n</sup> = n·x<sup>n−1</sup>","Constants: d/dx c = 0, and d/dx (c·f) = c·f′","Sum rule: differentiate each term separately",
 "d/dx e<sup>x</sup> = e<sup>x</sup>, and d/dx ln x = 1/x","To find a minimum, set f′(x) = 0 and solve for x."],
 l:[["watch","3Blue1Brown: Derivative formulas through geometry (Essence of Calculus, ch. 3; open it from the series page)","https://www.3blue1brown.com/topics/calculus"],
 ["do","Khan Academy: Derivative rules (practice exercises)","https://www.khanacademy.org/search?page_search_query=power%20rule%20derivatives"]],
 q:[["d/dx x³","3x²"],["d/dx (5x² + 3x + 7)","10x + 3"],["d/dx x⁻¹","−x⁻²"],["d/dx 4e<sup>x</sup>","4e<sup>x</sup>"],["d/dx ln x at x = 2","1/2"],
 ["Where does f(x) = x² − 4x + 1 have its minimum?","f′(x) = 2x − 4 = 0, so x = 2"]]},
{id:"3.3",t:"The chain rule (most important)",h:2,
 k:["For f(g(x)): d/dx = f′(g(x)) · g′(x). Differentiate the outside, keep the inside, then multiply by the derivative of the inside.",
 "A neural network is functions nested inside functions. Backpropagation is the chain rule applied over and over."],
 l:[["watch","3Blue1Brown: Visualizing the chain rule and product rule (ch. 4)","https://www.3blue1brown.com/lessons/chain-rule-and-product-rule"],
 ["do","Khan Academy: Chain rule unit (practice exercises)",KA+"differential-calculus/dc-chain"]],
 q:[["d/dx (3x + 1)²","2(3x + 1)·3 = 6(3x + 1)"],["d/dx e<sup>2x</sup>","2e<sup>2x</sup>"],["d/dx (x² + 1)³","3(x² + 1)²·2x = 6x(x² + 1)²"],["d/dx ln(x²)","(1/x²)·2x = 2/x"],
 ["Loss L = (w·x − y)². Find dL/dw.","2(w·x − y)·x"],["Same loss with w = 2, x = 3, y = 5. Evaluate dL/dw.","2(6 − 5)·3 = 6"]]},
{id:"3.4",t:"Why e<sup>x</sup> is special, and the sigmoid",h:1,
 k:["e<sup>x</sup> is its own derivative: d/dx e<sup>x</sup> = e<sup>x</sup>.","Sigmoid σ(x) = 1/(1 + e<sup>−x</sup>) squashes any number into the range (0, 1). It is used for probabilities and as an activation.",
 "Its derivative has a neat form: σ′(x) = σ(x)·(1 − σ(x))."],
 l:[["watch","3Blue1Brown: What's so special about Euler's number e? (ch. 5)","https://www.3blue1brown.com/lessons/eulers-number"]],
 q:[["d/dx e<sup>−x</sup>","−e<sup>−x</sup> (chain rule)"],["σ(0)","1/(1 + 1) = 0.5"],["σ′(0)","0.5 × 0.5 = 0.25"],["What does σ(x) approach as x gets very large? Very negative?","1 and 0"]]}
]},
{t:"Level 4: Calculus applied to neural networks",w:"about 1.5 h of video + practice",i:"Here Levels 2 and 3 come together. This series is also Week 1–3 material, so it counts twice.",T:[
{id:"4.1",t:"What a neural network computes",h:1,
 k:["A neuron computes z = w · x + b (a dot product plus a bias), then applies an activation: a = σ(z) or ReLU(z) = max(0, z).",
 "A layer is many neurons at once, a = activation(Wx + b), which is matrix multiplication."],
 l:[["watch","3Blue1Brown: But what is a neural network? (Neural Networks, ch. 1)","https://www.3blue1brown.com/lessons/neural-networks"]],
 q:[["x = [1, 2], w = [0.5, −1], b = 1. Compute z.","0.5 − 2 + 1 = −0.5"],["ReLU(−0.5) and σ(−0.5)","0, and 1/(1 + e<sup>0.5</sup>) = 1/2.6487 ≈ 0.378"]]},
{id:"4.2",t:"Partial derivatives, the gradient and gradient descent",h:2,
 k:["Partial derivative ∂f/∂x: differentiate with respect to x, treating every other variable as a constant.",
 "The gradient ∇f is the vector of all the partial derivatives. It points uphill.",
 "Gradient descent: w ← w − η·∇L, a small step downhill. η (eta) is the learning rate."],
 l:[["watch","3Blue1Brown: Gradient descent, how neural networks learn (ch. 2)","https://www.3blue1brown.com/lessons/gradient-descent"],
 ["do","Khan Academy: Multivariable derivatives (partial derivatives and the gradient only)",KA+"multivariable-calculus/multivariable-derivatives"]],
 q:[["f(x, y) = x² + 3xy + y². Find ∂f/∂x and ∂f/∂y.","∂f/∂x = 2x + 3y, ∂f/∂y = 3x + 2y"],["Same f: the gradient at (1, 2)","[2 + 6, 3 + 4] = [8, 7]"],
 ["L(w) = (w − 3)², start at w = 0, η = 0.1. Do one gradient-descent step.","dL/dw = 2(0 − 3) = −6; w = 0 − 0.1·(−6) = 0.6"],["Do the second step.","dL/dw = 2(0.6 − 3) = −4.8; w = 0.6 + 0.48 = 1.08"]],
 c:"Write a loop that runs 50 gradient-descent steps on L(w) = (w − 3)² and prints w. It should approach 3. Then try η = 1.1 and watch it blow up."},
{id:"4.3",t:"Backpropagation: the intuition",h:0.5,
 k:["Backprop works out how much each weight contributed to the error, starting from the output and moving backwards.",
 "Weights with larger gradients get changed more, because changing them reduces the loss most."],
 l:[["watch","3Blue1Brown: Backpropagation, intuitively (ch. 3)","https://www.3blue1brown.com/lessons/backpropagation"]],
 q:[["Why does backprop go backwards, from output to input?","Each layer's gradient needs the gradient of the layer after it (chain rule), so you start where the loss is computed."]]},
{id:"4.4",t:"Backpropagation calculus",h:1.5,
 k:["For one neuron: z = wx + b, a = σ(z), L = (a − y)².","Chain rule: dL/dw = (dL/da)·(da/dz)·(dz/dw) = 2(a − y) · σ(z)(1 − σ(z)) · x",
 "dL/db is the same, except dz/db = 1."],
 l:[["watch","3Blue1Brown: Backpropagation calculus (ch. 4)","https://www.3blue1brown.com/lessons/backpropagation-calculus"]],
 q:[["x = 1, w = 0, b = 0, y = 1. Compute z, a and L.","z = 0, a = σ(0) = 0.5, L = (0.5 − 1)² = 0.25"],
 ["Same values: compute dL/dw.","dL/da = 2(0.5 − 1) = −1; da/dz = 0.25; dz/dw = x = 1. So dL/dw = −0.25"],
 ["Update w with η = 1. Did the loss go down?","w = 0 − 1·(−0.25) = 0.25, so z = 0.25, a ≈ 0.562, L ≈ 0.192. Yes, it went down from 0.25."]],
 c:"Code the example above in Python and run 100 updates of w and b. Print L every 10 steps."}
]},
{t:"Level 5: Probability and statistics",w:"4–5 h",i:"Language models output probabilities, and evaluation needs statistics.",T:[
{id:"5.1",t:"Probability basics",h:1,
 k:["A probability is between 0 and 1. The probabilities of all possible outcomes sum to 1.","P(not A) = 1 − P(A)",
 "If A and B are independent: P(A and B) = P(A)·P(B)"],
 l:[["read","Seeing Theory: Basic Probability (interactive)","https://seeing-theory.brown.edu/basic-probability/index.html"],
 ["do","Khan Academy: Probability (practice exercises)",KA+"statistics-probability/probability-library"]],
 q:[["Fair die: P(even)","3/6 = 1/2"],["Fair die: P(not a 6)","5/6"],["Two fair coins: P(both heads)","1/2 × 1/2 = 1/4"],["Two fair coins: P(at least one head)","1 − P(no heads) = 1 − 1/4 = 3/4"]]},
{id:"5.2",t:"Conditional probability and Bayes' theorem",h:1.5,
 k:["P(A | B) means the probability of A given that B happened: P(A and B) / P(B).","Bayes: P(A | B) = P(B | A)·P(A) / P(B)",
 "Key lesson: when something is rare, even a good test gives mostly false alarms."],
 l:[["watch","3Blue1Brown: Bayes theorem, the geometry of changing beliefs","https://www.3blue1brown.com/lessons/bayes-theorem"],
 ["read","Seeing Theory: Compound Probability (conditional probability)","https://seeing-theory.brown.edu/compound-probability/index.html"]],
 q:[["A card is a face card (J, Q or K). P(it is a king)?","4 kings / 12 face cards = 1/3"],
 ["1% of people have a disease. The test detects 90% of cases, and gives a false positive for 9% of healthy people. You test positive. P(you have it)?",
 "P(+) = 0.9×0.01 + 0.09×0.99 = 0.009 + 0.0891 = 0.0981. P(disease | +) = 0.009/0.0981 ≈ 9%"]]},
{id:"5.3",t:"Probability distributions and the normal distribution",h:1,
 k:["A distribution lists every possible outcome with its probability.","Discrete: countable outcomes, e.g. the next token from a vocabulary. Continuous: any value in a range, e.g. height.",
 "Normal (bell curve): described by its mean μ and standard deviation σ. About 68% of values fall within 1σ of the mean, 95% within 2σ, 99.7% within 3σ."],
 l:[["read","Seeing Theory: Probability Distributions (interactive)","https://seeing-theory.brown.edu/probability-distributions/index.html"],
 ["do","Khan Academy: Modeling data distributions (normal distribution exercises)",KA+"statistics-probability/modeling-distributions-of-data"]],
 q:[["An LLM picks the next token. Is that distribution discrete or continuous?","Discrete: there is a fixed list (vocabulary) of tokens"],["A distribution is [0.2, 0.5, x]. What is x?","0.3, because the total must be 1"],
 ["Heights are normal with μ = 170 cm, σ = 10 cm. Roughly what % are between 160 and 180?","About 68% (within 1σ)"]]},
{id:"5.4",t:"Mean, variance and standard deviation",h:1,
 k:["Mean = Σx<sub>i</sub> / n","Variance = Σ(x<sub>i</sub> − mean)² / n: the average squared distance from the mean.","Standard deviation = √variance, in the same units as the data.",
 "NumPy: <code>np.mean</code>, <code>np.var</code>, <code>np.std</code> (these divide by n by default)."],
 l:[["do","Khan Academy: Summarizing quantitative data (mean, variance, SD)",KA+"statistics-probability/summarizing-quantitative-data"],
 ["watch","StatQuest: search “standard deviation”","https://www.youtube.com/@statquest/search?query=standard%20deviation"]],
 q:[["Data [2, 4, 4, 4, 5, 5, 7, 9]: the mean","40/8 = 5"],["Same data: variance and SD","Squared distances 9, 1, 1, 1, 0, 0, 4, 16 sum to 32; 32/8 = 4; SD = 2"]],
 c:"Check your answer with <code>np.var([2,4,4,4,5,5,7,9])</code> and <code>np.std(...)</code>."},
{id:"5.5",t:"Expected value",h:0.5,
 k:["E[X] = Σ x·P(x): the long-run average outcome.","It is how you reason about average cost, latency or accuracy across many requests."],
 l:[["do","Khan Academy: Random variables (expected value sections)",KA+"statistics-probability/random-variables-stats-library"]],
 q:[["Expected value of a fair die roll","(1+2+3+4+5+6)/6 = 3.5"],["A game: win £10 with probability 0.1, otherwise lose £2. Expected value?","10×0.1 + (−2)×0.9 = 1 − 1.8 = −£0.80, so don't play"]]}
]},
{t:"Level 6: Three ML ideas that combine everything",w:"about 1 h (you meet them again in Weeks 2 and 5)",i:"Each one is built from earlier levels. Do them last as a check.",T:[
{id:"6.1",t:"Softmax and temperature",h:0.5,
 k:["softmax(z)<sub>i</sub> = e<sup>z<sub>i</sub></sup> / Σ<sub>j</sub> e<sup>z<sub>j</sub></sup>. It turns any list of scores into probabilities that are positive and sum to 1.",
 "Temperature T: divide the scores by T first. T &gt; 1 flattens the probabilities (more random output); T &lt; 1 sharpens them (more predictable)."],
 l:[["read","Dive into Deep Learning: 4.1 Softmax Regression","https://d2l.ai/chapter_linear-classification/softmax-regression.html"],
 ["watch","StatQuest: search “softmax”","https://www.youtube.com/@statquest/search?query=softmax"]],
 q:[["softmax([2, 1, 0])","e², e¹, e⁰ = 7.389, 2.718, 1; sum 11.107, giving [0.665, 0.245, 0.090]"],
 ["Same scores at T = 2, i.e. softmax([1, 0.5, 0])","2.718, 1.649, 1; sum 5.367, giving [0.506, 0.307, 0.186]. Flatter."],
 ["Same scores at T = 0.5, i.e. softmax([4, 2, 0])","54.6, 7.39, 1; sum 63.0, giving [0.867, 0.117, 0.016]. Sharper."]],
 c:"Write <code>softmax(z, T=1.0)</code> in NumPy. Subtract <code>z.max()</code> before calling <code>np.exp</code> so large numbers don't overflow."},
{id:"6.2",t:"Cross-entropy loss",h:0.5,
 k:["When there is one correct answer: L = −ln(p<sub>correct</sub>), where p<sub>correct</sub> is the probability the model gave to the right answer.",
 "Confident and right means L is close to 0. Confident and wrong means L is large. The minus sign makes the loss positive (see 1.5).",
 "This is the loss used to train language models."],
 l:[["watch","StatQuest: search “cross entropy”","https://www.youtube.com/@statquest/search?query=cross%20entropy"]],
 q:[["The model gave 0.665 to the right answer. L?","−ln 0.665 ≈ 0.408"],["It gave 0.09 to the right answer. L?","−ln 0.09 ≈ 2.408 (much worse)"],["It gave 1.0 to the right answer. L?","−ln 1 = 0"]]},
{id:"6.3",t:"Cosine similarity",h:0.5,
 k:["cos θ = (a · b) / (‖a‖ ‖b‖). It ranges from −1 (opposite) through 0 (unrelated) to 1 (same direction).",
 "It ignores length and compares direction only. This is how RAG finds documents similar to a question."],
 l:[["read","Pinecone: Vector similarity explained","https://www.pinecone.io/learn/vector-similarity/"]],
 q:[["a = [1, 2, 3], b = [4, 5, 6]","32 / (√14 · √77) = 32 / 32.83 ≈ 0.975"],["a = [1, 0], b = [0, 1]","0"],["a = [1, 1], b = [2, 2]","1: same direction, different length"]],
 c:"Write <code>cosine(a, b)</code> in NumPy and check the three answers above."}
]}];

const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const total = LV.reduce((s, L) => s + L.T.length, 0);
const topic = T => `
<div class="tp" id="tp${T.id}" data-h="${T.h}"><h3><input type="checkbox" data-t="${T.id}" aria-label="Mark ${T.id} done"><span>${T.id} · ${T.t}</span><span class="tm">~${T.h} h</span></h3>
<h4>What you need to know</h4><ul>${T.k.map(x => `<li>${x}</li>`).join("")}</ul>
<h4>Watch / read</h4><ul class="lk">${T.l.map(x => `<li><span class="k">${x[0]}</span>${x[2] ? `<a href="${esc(x[2])}" target="_blank" rel="noopener">${x[1]}</a>` : x[1]}</li>`).join("")}</ul>
<h4>Practice (work it out first, then check)</h4><ol class="q">${T.q.map(x => `<li>${x[0]} <details class="a"><summary>Show answer</summary><span class="ans">${x[1]}</span></details></li>`).join("")}</ol>
${T.c ? `<h4>Code practice</h4><div>${T.c}</div>` : ""}</div>`;
const levels = LV.map((L, li) => `
<details class="lv"${li == 0 ? " open" : ""}><summary>${esc(L.t)}<small>${esc(L.w)}</small> <small class="lc" data-lv="${li}"></small></summary><p class="lvi">${esc(L.i)}</p>${L.T.map(topic).join("")}
</details>`).join("");

const page = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Maths Foundations for AI Engineering</title>
<!-- Generated by build-maths.js. Edit that file, not this one. -->
<style>
:root{--bg:#fafaf8;--fg:#1f1f1c;--mut:#6b6b64;--card:#fff;--bd:#e2e2dc;--ac:#2f6fed;--ok:#1d8a4e;--code:#f2f2ee}
@media (prefers-color-scheme:dark){:root{--bg:#171716;--fg:#ececE8;--mut:#a3a39b;--card:#212120;--bd:#35352f;--ac:#6b9bff;--ok:#4cc27f;--code:#2a2a28;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:860px;margin:0 auto;padding:20px 16px 60px}
h1{font-size:22px;margin:0 0 4px}.sub{color:var(--mut);margin:0 0 16px}
a{color:var(--ac)}
.card{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:14px;margin-bottom:12px}
.bar{height:10px;background:var(--bd);border-radius:6px;overflow:hidden}.bar i{display:block;height:100%;background:var(--ok);width:0}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.stat{flex:1;min-width:110px}.stat b{font-size:20px;display:block}.stat span{color:var(--mut);font-size:12px}
details.lv{margin-bottom:10px}
details.lv>summary{cursor:pointer;font-weight:600;padding:10px 12px;background:var(--card);border:1px solid var(--bd);border-radius:10px;list-style:none}
details.lv>summary small{color:var(--mut);font-weight:400;margin-left:6px}
.lvi{color:var(--mut);font-size:13px;margin:8px 2px 0}
.tp{margin:8px 0 0;padding:12px;border:1px solid var(--bd);border-radius:10px;background:var(--card)}
.tp.done{border-color:var(--ok)}
.tp h3{font-size:15px;margin:0;display:flex;gap:8px;align-items:flex-start}
.tp h3 input{margin-top:4px;width:17px;height:17px;flex:none}
.tm{color:var(--mut);font-size:12px;font-weight:400;margin-left:auto;white-space:nowrap}
h4{margin:10px 0 3px;font-size:12px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em}
ul,ol{margin:0;padding-left:20px}li{margin:2px 0}
.k{display:inline-block;min-width:44px;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--mut);border:1px solid var(--bd);border-radius:6px;padding:0 5px;margin-right:6px;text-align:center}
ul.lk{list-style:none;padding-left:0}
code,pre{font-family:ui-monospace,Consolas,monospace;background:var(--code);border-radius:5px}
code{padding:0 4px;font-size:13.5px}pre{padding:8px 10px;overflow:auto;font-size:13px;margin:4px 0}
ol.q>li{margin:5px 0}
details.a{display:inline}details.a>summary{display:inline;cursor:pointer;color:var(--ac);font-size:13px;margin-left:6px}
details.a[open]>summary{color:var(--mut)}
.ans{display:block;margin:3px 0 2px;padding:5px 9px;border-left:3px solid var(--ok);background:var(--code);border-radius:0 6px 6px 0;font-size:14px}
.note{font-size:13px;color:var(--mut)}
</style></head><body><main>
<p class="note"><a href="/">← Back to the tracker</a> · Supports lesson 0.1.3</p>
<h1>Maths Foundations for AI Engineering</h1>
<p class="sub">Everything you need from zero, in order. About 30–40 hours including practice. Progress saves to maths-progress.json.</p>

<div class="card">
<div class="bar"><i id="pb"></i></div>
<div class="row" style="margin-top:12px">
<div class="stat"><b id="s1">0 / ${total}</b><span>topics done</span></div>
<div class="stat"><b id="s2">–</b><span>estimated hours left (study time only)</span></div>
</div></div>

<div class="card"><b>How to use this page</b>
<ul style="margin-top:6px">
<li><b>Work top to bottom.</b> Each level builds on the one before it.</li>
<li>For each topic: read <i>What you need to know</i>, watch or read the linked material, then do <b>every</b> practice problem on paper or in Python <i>before</i> opening the answer.</li>
<li>Tick a topic only when you can do its problems without looking anything up.</li>
<li>Watching is not learning. If you skip the practice, the ideas will not stick.</li>
<li>Already know a topic? Do its practice problems. If you get them all right, tick it and move on.</li>
</ul></div>
${levels}

<div class="card" style="margin-top:12px"><b>Finished? Final self-test (the 0.1.3 deliverable)</b>
<ol style="margin-top:6px">
<li>What shape comes out of multiplying a (4×3) matrix by a (3×2) matrix?</li>
<li>Explain in one sentence why the dot product measures similarity.</li>
<li>For L = (w·x − y)², find dL/dw by hand.</li>
<li>What does softmax do to [2, 1, 0], and what happens when you raise the temperature?</li>
</ol>
<p class="note" style="margin-top:6px">Write down anything you could not answer as your gap list, commit it to your repo, and mark 0.1.3 in the tracker.</p></div>
</main>
<script>
var S = {}, _t;
function save(){ clearTimeout(_t); _t = setTimeout(function(){
  fetch("/api/maths", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(S)})
  .catch(function(){ alert("Could not save progress. Is the server running?"); }); }, 300); }
function upd(){
  var n = 0, d = 0, left = 0;
  document.querySelectorAll(".tp").forEach(function(tp){
    var id = tp.id.slice(2), on = !!S[id]; n++;
    if (on) d++; else left += +tp.dataset.h;
    tp.classList.toggle("done", on);
  });
  document.querySelectorAll(".lc").forEach(function(c){
    var tps = c.closest("details").querySelectorAll(".tp"), k = 0;
    tps.forEach(function(tp){ if (S[tp.id.slice(2)]) k++; });
    c.textContent = "· " + k + "/" + tps.length + " done";
  });
  document.getElementById("pb").style.width = (n ? d / n * 100 : 0) + "%";
  document.getElementById("s1").textContent = d + " / " + n;
  document.getElementById("s2").textContent = "~" + Math.round(left) + " h";
}
function init(){
  document.querySelectorAll("input[data-t]").forEach(function(e){
    e.checked = !!S[e.dataset.t];
    e.onchange = function(){ S[e.dataset.t] = e.checked; save(); upd(); };
  });
  upd();
}
fetch("/api/maths").then(function(r){ return r.json(); }).then(function(d){ S = d || {}; }).catch(function(){}).then(init);
</script></body></html>
`;
fs.writeFileSync(path.join(__dirname, "maths.html"), page);
console.log("maths.html written: " + total + " topics");
