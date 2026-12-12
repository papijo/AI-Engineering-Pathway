# Learning materials

Generated from `materials.json` (the tracker shows the same list when you click a lesson). Kinds: READ = article/docs/paper, WATCH = video/course, DO = hands-on code, REF = reference to keep open. **Start here** is what to open first; **Must do** is the one to complete (often the same item). The rest is optional. Links checked on 2026-11-28.

## Core resources

- `READ` [AI Engineering (Chip Huyen, O'Reilly book, paid) - the closest single book to this whole curriculum](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)
- `READ` [Dive into Deep Learning (free interactive book, PyTorch code)](https://d2l.ai/)
- `WATCH` [Andrej Karpathy - Neural Networks: Zero to Hero (video series)](https://karpathy.ai/zero-to-hero.html)
- `DO` [Hugging Face LLM Course (free)](https://huggingface.co/learn/llm-course)
- `DO` [Build a Large Language Model From Scratch - code repo (Sebastian Raschka)](https://github.com/rasbt/LLMs-from-scratch)
- `READ` [Mathematics for Machine Learning (free book)](https://mml-book.github.io/)

## Phase 0: Setup (Week 0)

### 0.1 Setup and readiness

**0.1.1 Python environment, Git repo, project structure** (deliverable: Repo with README)

- `READ` [Python tutorial: virtual environments and packages](https://docs.python.org/3/tutorial/venv.html) **[Start here]**
- `REF` [uv - fast Python project and dependency manager](https://docs.astral.sh/uv/)
- `READ` [Pro Git book (chapters 1-3)](https://git-scm.com/book/en/v2) **[Must do]**
- `WATCH` [The Missing Semester of Your CS Education (shell, Git, tooling)](https://missing.csail.mit.edu/)

**0.1.2 Compute and budget plan: local GPU, Colab or cloud credits** (deliverable: Written compute plan)

- `READ` [Tim Dettmers - Which GPU(s) to get for deep learning](https://timdettmers.com/2023/01/30/which-gpu-for-deep-learning/)
- `REF` [Google Colab FAQ (free tier limits, GPUs)](https://research.google.com/colaboratory/faq.html) **[Start here + Must do]**
- `REF` [Kaggle Notebooks docs (free weekly GPU quota)](https://www.kaggle.com/docs/notebooks)
- `REF` [RunPod pricing (example on-demand GPU cloud)](https://www.runpod.io/pricing)

**0.1.3 Maths check: vectors, derivatives, probability** (deliverable: Self-test and gap list)

- `DO` [START HERE: Maths Foundations checklist (28 topics, practice problems with answers)](/maths.html) **[Start here + Must do]**
- `WATCH` [3Blue1Brown - Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra)
- `WATCH` [3Blue1Brown - Essence of Calculus](https://www.3blue1brown.com/topics/calculus)
- `DO` [Khan Academy - Statistics and probability](https://www.khanacademy.org/math/statistics-probability)
- `READ` [Mathematics for Machine Learning (ch. 2, 5, 6)](https://mml-book.github.io/)

## Phase 1: ML and Deep Learning Foundations (Weeks 1–4)

### 1.1 Introduction to Machine Learning (Week 1)

**1.1.1 What is AI? AI vs ML vs Deep Learning** (deliverable: Concept notes)

- `DO` [Elements of AI (free intro course)](https://www.elementsofai.com/) **[Start here + Must do]**
- `DO` [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- `WATCH` [Andrew Ng - Machine Learning Specialization (audit free)](https://www.coursera.org/specializations/machine-learning-introduction)

**1.1.2 Types of ML: supervised, unsupervised, reinforcement** (deliverable: ML examples classification)

- `READ` [scikit-learn User Guide (supervised and unsupervised sections)](https://scikit-learn.org/stable/user_guide.html) **[Start here + Must do]**
- `READ` [OpenAI Spinning Up - Key concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html)
- `READ` [Sutton & Barto - Reinforcement Learning: An Introduction (ch. 1)](http://incompleteideas.net/book/the-book-2nd.html)

**1.1.3 Datasets, features, labels, train/validation/test** (deliverable: Prepare a dataset in Python)

- `DO` [Kaggle Learn - Intro to Machine Learning](https://www.kaggle.com/learn/intro-to-machine-learning) **[Start here + Must do]**
- `READ` [scikit-learn - Cross-validation and train/test splits](https://scikit-learn.org/stable/modules/cross_validation.html)
- `REF` [pandas - Getting started](https://pandas.pydata.org/docs/getting_started/index.html)

### 1.2 Maths and ML Algorithms (Week 2)

**1.2.1 Linear algebra: vectors, matrices, multiplication** (deliverable: NumPy matrix operations)

- `WATCH` [3Blue1Brown - Essence of Linear Algebra (ch. 1-4)](https://www.3blue1brown.com/topics/linear-algebra) **[Start here]**
- `DO` [NumPy - the absolute basics for beginners](https://numpy.org/doc/stable/user/absolute_beginners.html) **[Must do]**
- `READ` [Dive into Deep Learning - 2.3 Linear Algebra](https://d2l.ai/chapter_preliminaries/linear-algebra.html)

**1.2.2 Probability and statistics for ML** (deliverable: Statistical experiments)

- `READ` [Seeing Theory - visual probability and statistics](https://seeing-theory.brown.edu/) **[Start here + Must do]**
- `WATCH` [StatQuest (YouTube) - statistics and ML explained clearly](https://www.youtube.com/@statquest)
- `READ` [Think Stats (free book, Python)](https://greenteapress.com/wp/think-stats-2e/)
- `READ` [Dive into Deep Learning - 2.6 Probability and Statistics](https://d2l.ai/chapter_preliminaries/probability.html)

**1.2.3 Linear and logistic regression** (deliverable: Implement regression)

- `WATCH` [Andrew Ng ML Specialization - Course 1 (regression, classification)](https://www.coursera.org/specializations/machine-learning-introduction) **[Start here]**
- `REF` [scikit-learn - Linear models](https://scikit-learn.org/stable/modules/linear_model.html) **[Must do]**
- `READ` [Stanford CS229 lecture notes (ch. 1-2)](https://cs229.stanford.edu/main_notes.pdf)

**1.2.4 Loss functions, optimisation, gradient descent** (deliverable: Implement gradient descent)

- `WATCH` [3Blue1Brown - Gradient descent, how neural networks learn](https://www.3blue1brown.com/lessons/gradient-descent) **[Start here + Must do]**
- `READ` [Sebastian Ruder - An overview of gradient descent optimization algorithms](https://www.ruder.io/optimizing-gradient-descent/)
- `READ` [Dive into Deep Learning - Optimization Algorithms](https://d2l.ai/chapter_optimization/index.html)

**1.2.5 Overfitting, regularisation and classification metrics** (deliverable: Model evaluated with precision, recall and a confusion matrix)

- `DO` [Google ML Crash Course - Datasets, generalization and overfitting](https://developers.google.com/machine-learning/crash-course/overfitting) **[Start here]**
- `DO` [Google ML Crash Course - Accuracy, recall, precision](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) **[Must do]**
- `REF` [scikit-learn - Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html)

### 1.3 Neural Networks and PyTorch (Weeks 3–4)

**1.3.1 Neurons, weights, biases, activations** (deliverable: Implement a single neuron)

- `WATCH` [3Blue1Brown - Neural networks series](https://www.3blue1brown.com/topics/neural-networks) **[Start here + Must do]**
- `READ` [Michael Nielsen - Neural Networks and Deep Learning, ch. 1](https://neuralnetworksanddeeplearning.com/chap1.html)

**1.3.2 Feed-forward networks** (deliverable: Build a network in NumPy)

- `READ` [Dive into Deep Learning - Multilayer Perceptrons](https://d2l.ai/chapter_multilayer-perceptrons/index.html) **[Start here]**
- `DO` [Michael Nielsen - Neural Networks and Deep Learning, ch. 1 (network code)](https://neuralnetworksanddeeplearning.com/chap1.html) **[Must do]**

**1.3.3 Forward propagation** (deliverable: Implement forward propagation)

- `READ` [Dive into Deep Learning - Forward and backward propagation](https://d2l.ai/chapter_multilayer-perceptrons/backprop.html) **[Start here + Must do]**
- `READ` [Stanford CS231n - Neural Networks Part 1](https://cs231n.github.io/neural-networks-1/)

**1.3.4 Backpropagation and the chain rule** (deliverable: Implement backpropagation)

- `WATCH` [Karpathy - The spelled-out intro to backprop: building micrograd](https://www.youtube.com/watch?v=VMj-3S1tku0) **[Must do]**
- `WATCH` [3Blue1Brown - Backpropagation](https://www.3blue1brown.com/lessons/backpropagation) **[Start here]**
- `READ` [Stanford CS231n - Backpropagation, intuitions](https://cs231n.github.io/optimization-2/)
- `READ` [Michael Nielsen - ch. 2, How backpropagation works](https://neuralnetworksanddeeplearning.com/chap2.html)

**1.3.5 PyTorch tensors, autograd, nn.Module** (deliverable: Rebuild network in PyTorch)

- `DO` [PyTorch - Learn the Basics (official tutorial)](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) **[Start here + Must do]**
- `DO` [PyTorch - Automatic differentiation with torch.autograd](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html)
- `READ` [Learn PyTorch for Deep Learning (free online book)](https://www.learnpytorch.io/)

**1.3.6 Training loops, optimisers, evaluation** (deliverable: Train and evaluate a model)

- `DO` [PyTorch - Optimizing model parameters (training loop)](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html) **[Start here + Must do]**
- `READ` [Karpathy - A Recipe for Training Neural Networks](https://karpathy.github.io/2019/04/25/recipe/)
- `WATCH` [fast.ai - Practical Deep Learning for Coders](https://course.fast.ai/)

## Phase 2: Transformers, LLMs and Model Engineering (Weeks 5–7)

### 2.1 NLP and Tokenisation (Week 5)

**2.1.1 Intro to NLP and language modelling** (deliverable: NLP concept notes)

- `READ` [Jurafsky & Martin - Speech and Language Processing (ch. 2-3)](https://web.stanford.edu/~jurafsky/slp3/)
- `WATCH` [Karpathy - Building makemore (bigram language model)](https://www.youtube.com/watch?v=PaCmpygFfXo)
- `READ` [Hugging Face LLM Course - ch. 1](https://huggingface.co/learn/llm-course/chapter1/1) **[Start here + Must do]**

**2.1.2 Tokenisation and subword tokenisation** (deliverable: Build a basic tokenizer)

- `WATCH` [Karpathy - Let's build the GPT Tokenizer](https://www.youtube.com/watch?v=zduSFxRajkE) **[Start here]**
- `DO` [minbpe - minimal BPE tokenizer code](https://github.com/karpathy/minbpe) **[Must do]**
- `DO` [Hugging Face LLM Course - ch. 6, The Tokenizers library](https://huggingface.co/learn/llm-course/chapter6/1)
- `REF` [Tiktokenizer - see how real models tokenize text](https://tiktokenizer.vercel.app/)

**2.1.3 Word embeddings** (deliverable: Generate and inspect embeddings)

- `READ` [Jay Alammar - The Illustrated Word2vec](https://jalammar.github.io/illustrated-word2vec/) **[Start here]**
- `READ` [Jurafsky & Martin - ch. 6, Vector Semantics and Embeddings](https://web.stanford.edu/~jurafsky/slp3/)
- `DO` [Sentence Transformers documentation](https://sbert.net/) **[Must do]**

### 2.2 Transformer Architecture (Week 6)

**2.2.1 Why transformers replaced older sequence models** (deliverable: Architecture comparison)

- `READ` [Chris Olah - Understanding LSTM Networks](https://colah.github.io/posts/2015-08-Understanding-LSTMs/)
- `READ` [Vaswani et al. - Attention Is All You Need (paper)](https://arxiv.org/abs/1706.03762)
- `READ` [Jay Alammar - The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) **[Start here + Must do]**

**2.2.2 Attention and self-attention** (deliverable: Scaled dot-product attention)

- `WATCH` [3Blue1Brown - Attention in transformers, visually explained](https://www.3blue1brown.com/lessons/attention) **[Start here]**
- `WATCH` [Karpathy - Let's build GPT from scratch, in code](https://www.youtube.com/watch?v=kCc8FmEb1nY) **[Must do]**
- `READ` [Dive into Deep Learning - Attention Mechanisms and Transformers](https://d2l.ai/chapter_attention/index.html)

**2.2.3 Multi-head attention, positional encoding** (deliverable: Attention components)

- `DO` [The Annotated Transformer (Harvard NLP, line-by-line code)](https://nlp.seas.harvard.edu/annotated-transformer/) **[Must do]**
- `READ` [Amirhossein Kazemnejad - Transformer positional encoding explained](https://kazemnejad.com/blog/transformer_architecture_positional_encoding/)
- `READ` [Jay Alammar - The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) **[Start here]**

**2.2.4 Transformer blocks, encoder, decoder, GPT** (deliverable: Simplified transformer block)

- `READ` [Jay Alammar - The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/) **[Start here]**
- `REF` [Transformer Explainer (interactive GPT-2 in the browser)](https://poloclub.github.io/transformer-explainer/)
- `DO` [nanoGPT (Karpathy)](https://github.com/karpathy/nanoGPT)
- `DO` [LLMs-from-scratch - ch. 3-4 (Raschka)](https://github.com/rasbt/LLMs-from-scratch) **[Must do]**

### 2.3 LLM Engineering and Inference (Week 7)

**2.3.1 Pretraining and instruction tuning** (deliverable: Model lifecycle notes)

- `WATCH` [Karpathy - Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI)
- `WATCH` [Karpathy - Intro to Large Language Models (1 hour)](https://www.youtube.com/watch?v=zjkBMFhNj_g) **[Start here + Must do]**
- `READ` [Ouyang et al. - InstructGPT paper](https://arxiv.org/abs/2203.02155)

**2.3.2 Generation, context windows, sampling** (deliverable: Generation experiments)

- `READ` [Hugging Face - How to generate text (decoding methods)](https://huggingface.co/blog/how-to-generate) **[Start here + Must do]**
- `REF` [Transformers - Generation strategies](https://huggingface.co/docs/transformers/generation_strategies)
- `REF` [Claude docs - Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)

**2.3.3 Open-weight models, formats, quantisation** (deliverable: Compare model configurations)

- `READ` [Maarten Grootendorst - A Visual Guide to Quantization](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-quantization) **[Start here + Must do]**
- `REF` [Hugging Face Hub - GGUF format](https://huggingface.co/docs/hub/gguf)
- `REF` [Transformers - Quantization overview](https://huggingface.co/docs/transformers/main/en/quantization/overview)
- `REF` [safetensors docs](https://huggingface.co/docs/safetensors)

**2.3.4 Running models with Ollama and Hugging Face** (deliverable: Local LLM application)

- `DO` [Ollama (README, model library, API)](https://github.com/ollama/ollama) **[Start here]**
- `DO` [ollama-python client](https://github.com/ollama/ollama-python) **[Must do]**
- `REF` [Transformers - Pipelines](https://huggingface.co/docs/transformers/main_classes/pipelines)

**2.3.5 Hosted LLM APIs: cost, latency, rate limits, retries** (deliverable: API wrapper that logs tokens and cost)

- `REF` [Claude API overview](https://platform.claude.com/docs/en/api/overview) **[Start here]**
- `REF` [Claude API - Rate limits](https://platform.claude.com/docs/en/api/rate-limits) **[Must do]**
- `REF` [OpenAI API docs](https://developers.openai.com/api/docs)
- `DO` [Tenacity - retry library for Python](https://tenacity.readthedocs.io/en/latest/)

### 2.4 Prompting and Context Engineering (Added, no set week)

**2.4.1 Prompt fundamentals: instructions, context, examples** (deliverable: Prompt set for one task, with before and after outputs)

- `DO` [Anthropic - Interactive prompt engineering tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) **[Start here + Must do]**
- `READ` [Claude docs - Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- `READ` [OpenAI - Prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering)

**2.4.2 Structured output and testing prompt changes** (deliverable: Schema-checked extraction prompt, compared across versions)

- `READ` [Claude docs - Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) **[Start here]**
- `READ` [OpenAI - Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- `DO` [Instructor - structured outputs in Python](https://python.useinstructor.com/)
- `DO` [Promptfoo - compare and test prompts](https://www.promptfoo.dev/docs/intro/) **[Must do]**

**2.4.3 Context management: the window, compaction, prompt caching** (deliverable: Long conversation app that logs tokens with and without caching)

- `READ` [Anthropic - Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) **[Start here]**
- `REF` [Claude docs - Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) **[Must do]**
- `REF` [Claude docs - Compaction](https://platform.claude.com/docs/en/build-with-claude/compaction)
- `REF` [OpenAI - Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)

**2.4.4 Reasoning models: when the extra cost and delay pay off** (deliverable: Comparison of quality, cost and latency on the same tasks)

- `READ` [Sebastian Raschka - Understanding reasoning LLMs](https://magazine.sebastianraschka.com/p/understanding-reasoning-llms) **[Start here + Must do]**
- `REF` [Claude docs - Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking)
- `REF` [OpenAI - Reasoning models](https://developers.openai.com/api/docs/guides/reasoning)

### 2.5 Evaluation and Testing (Added, no set week)

**2.5.1 Success criteria, test sets and error analysis** (deliverable: Test set and a categorised list of failures)

- `READ` [Hamel Husain - Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) **[Start here]**
- `READ` [Claude docs - Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) **[Must do]**
- `REF` [Hamel Husain - AI evals FAQ](https://hamel.dev/blog/posts/evals-faq/)

**2.5.2 Using a model as a judge, and its limits** (deliverable: Judge prompt checked against your own labels)

- `READ` [Hamel Husain - Using LLM-as-a-judge: a complete guide](https://hamel.dev/blog/posts/llm-judge/) **[Start here + Must do]**
- `READ` [Eugene Yan - Evaluating the effectiveness of LLM evaluators](https://eugeneyan.com/writing/llm-evaluators/)
- `READ` [Zheng et al. - Judging LLM-as-a-Judge (paper)](https://arxiv.org/abs/2306.05685)

**2.5.3 Testing and CI for LLM applications** (deliverable: Tests and evals that run on every push)

- `DO` [pytest documentation](https://docs.pytest.org/en/stable/) **[Start here]**
- `DO` [GitHub Actions - Quickstart](https://docs.github.com/en/actions/get-started/quickstart) **[Must do]**
- `REF` [Promptfoo - evals from the command line and CI](https://www.promptfoo.dev/docs/intro/)

## Phase 3: Retrieval-Augmented Generation (Weeks 8–11)

### 3.1 RAG Fundamentals and Document Processing (Week 8)

**3.1.1 What is RAG and why** (deliverable: RAG architecture diagram)

- `READ` [Lewis et al. - Retrieval-Augmented Generation (original paper)](https://arxiv.org/abs/2005.11401)
- `READ` [Anthropic - Introducing Contextual Retrieval](https://www.anthropic.com/research/contextual-retrieval)
- `READ` [Pinecone - Retrieval-Augmented Generation](https://www.pinecone.io/learn/retrieval-augmented-generation/) **[Start here + Must do]**

**3.1.2 Document ingestion and extraction** (deliverable: PDF/DOCX parser)

- `REF` [PyMuPDF documentation](https://pymupdf.readthedocs.io/en/latest/)
- `REF` [python-docx documentation](https://python-docx.readthedocs.io/en/latest/)
- `DO` [Docling (PDF/DOCX to structured text)](https://docling-project.github.io/docling/) **[Start here + Must do]**
- `DO` [Microsoft MarkItDown](https://github.com/microsoft/markitdown)

**3.1.3 Cleaning and metadata extraction** (deliverable: Preprocessing pipeline)

- `REF` [Unstructured - open source docs (partition, clean, metadata)](https://docs.unstructured.io/open-source/introduction/overview) **[Start here]**
- `REF` [Pydantic - define metadata schemas](https://pydantic.dev/docs/validation/latest/get-started/) **[Must do]**
- `REF` [ftfy - fixes broken Unicode text](https://ftfy.readthedocs.io/en/latest/)

**3.1.4 Chunking strategies** (deliverable: Compare three chunking methods)

- `READ` [Pinecone - Chunking strategies for LLM applications](https://www.pinecone.io/learn/chunking-strategies/) **[Start here + Must do]**
- `READ` [Chroma Research - Evaluating chunking strategies](https://www.trychroma.com/research/evaluating-chunking)
- `REF` [ChunkViz - visualise chunk splitters](https://chunkviz.up.railway.app/)

**3.1.5 Build a 20-question eval set from your documents** (deliverable: Eval set file)

- `READ` [Hamel Husain - Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) **[Start here + Must do]**
- `READ` [Claude docs - Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- `REF` [Ragas documentation (test set generation)](https://docs.ragas.io/en/stable/)

**3.1.6 Difficult documents: scans, OCR, tables and vision models** (deliverable: Extraction accuracy compared on scanned and table-heavy files)

- `DO` [Docling (layout, tables and OCR)](https://docling-project.github.io/docling/) **[Start here + Must do]**
- `REF` [Tesseract OCR](https://github.com/tesseract-ocr/tesseract)
- `REF` [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)
- `READ` [Claude docs - PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support)
- `READ` [Claude docs - Vision](https://platform.claude.com/docs/en/build-with-claude/vision)

### 3.2 Embeddings and Vector Databases (Week 9)

**3.2.1 Embedding models** (deliverable: Embedding experiment)

- `DO` [Sentence Transformers documentation](https://sbert.net/) **[Start here + Must do]**
- `REF` [MTEB embedding leaderboard](https://huggingface.co/spaces/mteb/leaderboard)
- `READ` [OpenAI - Embeddings guide](https://developers.openai.com/api/docs/guides/embeddings)

**3.2.2 Similarity metrics and vector search** (deliverable: Similarity search)

- `READ` [Pinecone - Vector similarity explained](https://www.pinecone.io/learn/vector-similarity/) **[Start here + Must do]**
- `READ` [Pinecone - HNSW explained](https://www.pinecone.io/learn/series/faiss/hnsw/)
- `REF` [FAISS wiki](https://github.com/facebookresearch/faiss/wiki)

**3.2.3 Vector databases and indexing** (deliverable: PostgreSQL + pgvector setup)

- `DO` [pgvector README (install, HNSW/IVFFlat indexes)](https://github.com/pgvector/pgvector) **[Start here + Must do]**
- `DO` [pgvector-python (psycopg, SQLAlchemy examples)](https://github.com/pgvector/pgvector-python)
- `READ` [Supabase - AI and vectors guide](https://supabase.com/docs/guides/ai)

**3.2.4 Metadata filtering and retrieval** (deliverable: Filtered retrieval engine)

- `READ` [pgvector README - filtering section](https://github.com/pgvector/pgvector#filtering) **[Start here + Must do]**
- `READ` [Qdrant - Filtering concepts](https://qdrant.tech/documentation/search/filtering/)

### 3.3 Advanced Retrieval (Week 10)

**3.3.1 Keyword search and BM25** (deliverable: Keyword search)

- `READ` [Elastic - Practical BM25, the algorithm and its variables](https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables) **[Start here]**
- `REF` [PostgreSQL - Full text search](https://www.postgresql.org/docs/current/textsearch.html) **[Must do]**
- `DO` [rank_bm25 (Python)](https://github.com/dorianbrown/rank_bm25)
- `READ` [Manning et al. - Introduction to Information Retrieval (free book)](https://nlp.stanford.edu/IR-book/)

**3.3.2 Hybrid search** (deliverable: Vector + keyword retrieval)

- `DO` [Supabase - Hybrid search with Postgres](https://supabase.com/docs/guides/ai/hybrid-search) **[Start here + Must do]**
- `READ` [Cormack et al. - Reciprocal Rank Fusion (paper)](https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf)
- `READ` [Anthropic - Contextual Retrieval (BM25 + embeddings)](https://www.anthropic.com/research/contextual-retrieval)

**3.3.3 Reranking and cross-encoders** (deliverable: Reranking)

- `READ` [Pinecone - Rerankers and two-stage retrieval](https://www.pinecone.io/learn/series/rag/rerankers/) **[Start here]**
- `DO` [Sentence Transformers - Cross-encoder usage](https://sbert.net/docs/cross_encoder/usage/usage.html) **[Must do]**
- `REF` [Cohere - Rerank overview](https://docs.cohere.com/docs/rerank-overview)

**3.3.4 Query rewriting** (deliverable: Improved retrieval pipeline)

- `READ` [Gao et al. - HyDE: Precise Zero-Shot Dense Retrieval (paper)](https://arxiv.org/abs/2212.10496) **[Start here + Must do]**
- `READ` [Ma et al. - Query Rewriting for Retrieval-Augmented LLMs (paper)](https://arxiv.org/abs/2305.14283)

### 3.4 RAG Generation and Evaluation (Week 11)

**3.4.1 Context construction and prompting** (deliverable: Context builder)

- `READ` [Claude docs - Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) **[Start here]**
- `READ` [Claude docs - Long context prompting tips](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/long-context-tips) **[Must do]**
- `READ` [Liu et al. - Lost in the Middle (paper)](https://arxiv.org/abs/2307.03172)

**3.4.2 Answers and source citations** (deliverable: Cited Q&A API)

- `REF` [Claude docs - Citations](https://platform.claude.com/docs/en/build-with-claude/citations) **[Start here]**
- `DO` [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/) **[Must do]**

**3.4.3 RAG evaluation metrics** (deliverable: Evaluation report)

- `REF` [Ragas documentation (faithfulness, context precision/recall)](https://docs.ragas.io/en/stable/) **[Must do]**
- `READ` [TruLens - The RAG triad](https://www.trulens.org/getting_started/core_concepts/rag_triad/) **[Start here]**
- `READ` [Pinecone - Evaluation measures in information retrieval](https://www.pinecone.io/learn/offline-evaluation/)

**3.4.4 Optimisation and failure analysis** (deliverable: Improved RAG)

- `READ` [Barnett et al. - Seven Failure Points When Engineering a RAG System](https://arxiv.org/abs/2401.05856) **[Start here]**
- `READ` [Hamel Husain - A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/) **[Must do]**

**3.4.5 Prompt injection and document security basics** (deliverable: Threat notes and mitigations)

- `READ` [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) **[Must do]**
- `READ` [Simon Willison - Prompt injection series](https://simonwillison.net/series/prompt-injection/) **[Start here]**
- `READ` [Greshake et al. - Indirect Prompt Injection (paper)](https://arxiv.org/abs/2302.12173)

**3.4.6 Per-user access control and personal data** (deliverable: Retrieval that only returns what the user may see, with a test proving it)

- `DO` [Supabase - RAG with permissions](https://supabase.com/docs/guides/ai/rag-with-permissions) **[Start here + Must do]**
- `REF` [PostgreSQL - Row security policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- `DO` [Presidio - detect and redact personal data](https://github.com/data-privacy-stack/presidio)
- `READ` [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)

**P3 Project: Enterprise Document Intelligence** (deliverable: Working application)

- `DO` [Claude Cookbooks (RAG and contextual retrieval notebooks)](https://github.com/anthropics/claude-cookbooks) **[Start here + Must do]**
- `REF` [pgvector README](https://github.com/pgvector/pgvector)
- `REF` [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/)

## Phase 4: AI Agents and MCP (Weeks 12–17)

### 4.1 Agent Fundamentals (Week 12)

**4.1.1 What are AI agents?** (deliverable: Agent architecture)

- `READ` [Anthropic - Building effective agents](https://www.anthropic.com/research/building-effective-agents) **[Start here + Must do]**
- `READ` [Lilian Weng - LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/)
- `DO` [Hugging Face Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction)

**4.1.2 Tool and function calling** (deliverable: Tool-calling app)

- `DO` [Claude docs - Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) **[Start here + Must do]**
- `READ` [OpenAI - Function calling guide](https://developers.openai.com/api/docs/guides/function-calling)

**4.1.3 Structured outputs and tool schemas** (deliverable: Typed tool definitions)

- `READ` [JSON Schema - Getting started step by step](https://json-schema.org/learn/getting-started-step-by-step)
- `REF` [Pydantic documentation](https://pydantic.dev/docs/validation/latest/get-started/) **[Must do]**
- `DO` [Instructor - structured outputs from LLMs](https://python.useinstructor.com/)
- `REF` [Claude docs - Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) **[Start here]**

**4.1.4 Execution loops and ReAct** (deliverable: Agent without a framework)

- `READ` [Yao et al. - ReAct: Synergizing Reasoning and Acting (paper)](https://arxiv.org/abs/2210.03629)
- `READ` [Anthropic - Building effective agents (the agent loop)](https://www.anthropic.com/research/building-effective-agents)
- `DO` [Hugging Face Agents Course - Unit 1 (thought, action, observation)](https://huggingface.co/learn/agents-course/unit1/introduction) **[Start here + Must do]**

### 4.2 Agent State, Memory, Planning (Week 13)

**4.2.1 State and conversation management** (deliverable: Stateful agent)

- `READ` [Anthropic - Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) **[Start here + Must do]**
- `REF` [LangGraph docs (state, persistence)](https://docs.langchain.com/oss/python/langgraph/overview)

**4.2.2 Short and long-term memory** (deliverable: Memory implementation)

- `READ` [Packer et al. - MemGPT: Towards LLMs as Operating Systems (paper)](https://arxiv.org/abs/2310.08560)
- `READ` [Lilian Weng - LLM Powered Autonomous Agents (memory section)](https://lilianweng.github.io/posts/2023-06-23-agent/) **[Start here + Must do]**
- `REF` [Mem0 docs (memory layer example)](https://docs.mem0.ai/introduction)

**4.2.3 Planning and task decomposition** (deliverable: Multi-step planner)

- `READ` [Wang et al. - Plan-and-Solve Prompting (paper)](https://arxiv.org/abs/2305.04091)
- `READ` [Lilian Weng - Agents, planning section](https://lilianweng.github.io/posts/2023-06-23-agent/) **[Start here + Must do]**
- `READ` [Anthropic - How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system)

**4.2.4 Retries and error handling** (deliverable: Reliable execution engine)

- `READ` [AWS Builders' Library - Timeouts, retries and backoff with jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) **[Start here]**
- `REF` [Claude API - Errors](https://platform.claude.com/docs/en/api/errors)
- `DO` [Tenacity - retry library for Python](https://tenacity.readthedocs.io/en/latest/) **[Must do]**

### 4.3 Orchestration with LangGraph (Week 14)

**4.3.1 LangGraph architecture** (deliverable: Basic graph)

- `READ` [LangGraph docs (current, official)](https://docs.langchain.com/oss/python/langgraph/overview)
- `WATCH` [LangChain Academy - Introduction to LangGraph (free course)](https://academy.langchain.com/courses/intro-to-langgraph) **[Start here + Must do]**
- `REF` [LangGraph GitHub (examples)](https://github.com/langchain-ai/langgraph)

**4.3.2 Nodes, edges, conditional routing** (deliverable: Conditional workflow)

- `READ` [LangGraph docs - Graph API (nodes, edges, conditional edges)](https://docs.langchain.com/oss/python/langgraph/overview)
- `DO` [LangChain Academy - Introduction to LangGraph, module 1](https://academy.langchain.com/courses/intro-to-langgraph) **[Start here + Must do]**

**4.3.3 Persistence, checkpoints, interrupts** (deliverable: Resumable agent)

- `READ` [LangGraph docs - Persistence, checkpointers, interrupts](https://docs.langchain.com/oss/python/langgraph/overview)
- `DO` [LangChain Academy - Introduction to LangGraph, modules 2-3](https://academy.langchain.com/courses/intro-to-langgraph) **[Start here + Must do]**

**4.3.4 Human-in-the-loop approvals** (deliverable: Approval-enabled agent)

- `READ` [LangGraph docs - Human-in-the-loop](https://docs.langchain.com/oss/python/langgraph/overview)
- `DO` [LangChain Academy - Introduction to LangGraph, module 3](https://academy.langchain.com/courses/intro-to-langgraph) **[Start here + Must do]**

### 4.4 Advanced Agent Architectures (Week 15)

**4.4.1 Router and sequential patterns** (deliverable: Workflow implementation)

- `READ` [Anthropic - Building effective agents (routing, prompt chaining)](https://www.anthropic.com/research/building-effective-agents) **[Start here + Must do]**
- `REF` [OpenAI Agents SDK (handoffs, orchestration)](https://openai.github.io/openai-agents-python/)

**4.4.2 Parallel and supervisor patterns** (deliverable: Multi-agent experiment)

- `READ` [Anthropic - How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system) **[Must do]**
- `READ` [Cognition - Don't Build Multi-Agents (the counter-argument)](https://cognition.com/blog/dont-build-multi-agents)
- `READ` [Anthropic - Building effective agents (parallelization, orchestrator-workers)](https://www.anthropic.com/research/building-effective-agents) **[Start here]**

**4.4.3 Agent evaluation and observability** (deliverable: Trace analysis)

- `DO` [Langfuse docs (open-source tracing and evals)](https://langfuse.com/docs) **[Start here + Must do]**
- `REF` [OpenTelemetry - Generative AI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- `REF` [Arize Phoenix (open-source observability)](https://github.com/Arize-ai/phoenix)
- `READ` [Hamel Husain - Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/)

**4.4.4 Agent security and guardrails** (deliverable: Secured agent)

- `READ` [Simon Willison - The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) **[Start here]**
- `READ` [OWASP GenAI Security Project (LLM and agentic threats)](https://genai.owasp.org/) **[Must do]**
- `REF` [NVIDIA NeMo Guardrails](https://github.com/NVIDIA-NeMo/Guardrails)

### 4.5 MCP Fundamentals (Week 16)

**4.5.1 MCP architecture and concepts** (deliverable: Architecture diagram)

- `READ` [MCP docs - Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) **[Start here + Must do]**
- `WATCH` [Anthropic Academy - Introduction to Model Context Protocol (free)](https://anthropic.skilljar.com/introduction-to-model-context-protocol)
- `REF` [MCP specification (latest)](https://modelcontextprotocol.io/specification/latest)

**4.5.2 JSON-RPC and lifecycle** (deliverable: Protocol experiment)

- `READ` [JSON-RPC 2.0 specification](https://www.jsonrpc.org/specification) **[Start here]**
- `READ` [MCP spec - Versioning and Compatibility (replaced the older Lifecycle page)](https://modelcontextprotocol.io/specification/latest/basic/lifecycle)
- `READ` [MCP spec - Changelog (what changed in the latest version)](https://modelcontextprotocol.io/specification/latest/changelog)
- `DO` [MCP Inspector (watch real messages)](https://github.com/modelcontextprotocol/inspector) **[Must do]**

**4.5.3 Tools, resources, prompts** (deliverable: Basic MCP server)

- `DO` [MCP docs - Build an MCP server](https://modelcontextprotocol.io/docs/develop/build-server) **[Start here + Must do]**
- `REF` [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)
- `REF` [MCP spec - Server tools](https://modelcontextprotocol.io/specification/latest/server/tools)
- `REF` [MCP spec - Resources](https://modelcontextprotocol.io/specification/latest/server/resources)

**4.5.4 Transports: stdio and Streamable HTTP** (deliverable: Two transports)

- `READ` [MCP spec - Transports (stdio, Streamable HTTP)](https://modelcontextprotocol.io/specification/latest/basic/transports) **[Start here + Must do]**
- `DO` [FastMCP docs](https://gofastmcp.com/)

### 4.6 Advanced MCP Engineering (Week 17)

**4.6.1 Building MCP clients** (deliverable: MCP client)

- `DO` [MCP docs - Build an MCP client](https://modelcontextprotocol.io/docs/develop/build-client) **[Start here + Must do]**
- `REF` [MCP Python SDK (client section)](https://github.com/modelcontextprotocol/python-sdk)

**4.6.2 Remote MCP server integration** (deliverable: Remote integration)

- `REF` [Claude docs - MCP connector (remote servers via the API)](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) **[Start here + Must do]**
- `REF` [MCP reference servers](https://github.com/modelcontextprotocol/servers)

**4.6.3 Authentication and security** (deliverable: Secured MCP server)

- `READ` [MCP spec - Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization) **[Must do]**
- `READ` [MCP - Security best practices](https://modelcontextprotocol.io/specification/latest/basic/security_best_practices) **[Start here]**
- `REF` [OAuth 2.1 draft (IETF)](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/)

**4.6.4 Integrating MCP with AI apps** (deliverable: Complete integration)

- `WATCH` [Anthropic Academy - MCP: Advanced Topics](https://anthropic.skilljar.com/model-context-protocol-advanced-topics) **[Start here]**
- `DO` [MCP docs - Build an MCP client](https://modelcontextprotocol.io/docs/develop/build-client) **[Must do]**

**P4a Project: Financial reconciliation agent** (deliverable: Working agent)

- `READ` [Anthropic - Building effective agents](https://www.anthropic.com/research/building-effective-agents) **[Start here]**
- `REF` [LangGraph docs (human-in-the-loop for approving matches)](https://docs.langchain.com/oss/python/langgraph/overview) **[Must do]**
- `REF` [pandas - Merge, join, concatenate (matching transactions)](https://pandas.pydata.org/docs/user_guide/merging.html)

**P4b Project: DMS MCP server** (deliverable: Working server)

- `DO` [MCP docs - Build an MCP server](https://modelcontextprotocol.io/docs/develop/build-server) **[Start here + Must do]**
- `REF` [MCP spec - Resources (expose documents)](https://modelcontextprotocol.io/specification/latest/server/resources)
- `REF` [MCP reference servers (filesystem server is a good model)](https://github.com/modelcontextprotocol/servers)

## Phase 5: Fine-tuning (optional) (Weeks 18–21)

### 5.1 Training Data and Fine-tuning Foundations (Week 18)

**5.1.1 Pretraining vs fine-tuning** (deliverable: Lifecycle comparison)

- `DO` [Hugging Face LLM Course - ch. 11, Supervised Fine-Tuning](https://huggingface.co/learn/llm-course/chapter11/1) **[Start here + Must do]**
- `DO` [LLMs-from-scratch - ch. 5-7 (pretraining and fine-tuning)](https://github.com/rasbt/LLMs-from-scratch)
- `WATCH` [Karpathy - Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI)

**5.1.2 Dataset preparation and cleaning** (deliverable: Prepared dataset)

- `REF` [Hugging Face Datasets docs](https://huggingface.co/docs/datasets) **[Start here + Must do]**
- `READ` [Zhou et al. - LIMA: Less Is More for Alignment (paper)](https://arxiv.org/abs/2305.11206)

**5.1.3 Instruction datasets, chat templates** (deliverable: Training dataset)

- `READ` [Transformers - Chat templates](https://huggingface.co/docs/transformers/main/en/chat_templating) **[Start here + Must do]**
- `REF` [Stanford Alpaca (instruction dataset format)](https://github.com/tatsu-lab/stanford_alpaca)

**5.1.4 SFT and training objectives** (deliverable: Training configuration)

- `DO` [TRL - SFT Trainer](https://huggingface.co/docs/trl/sft_trainer) **[Start here + Must do]**
- `REF` [TRL documentation](https://huggingface.co/docs/trl)

### 5.2 Parameter-Efficient Fine-tuning (Week 19)

**5.2.1 Full vs parameter-efficient fine-tuning** (deliverable: Comparison)

- `READ` [PEFT documentation](https://huggingface.co/docs/peft)
- `READ` [Sebastian Raschka - Practical tips for finetuning LLMs using LoRA](https://magazine.sebastianraschka.com/p/practical-tips-for-finetuning-llms) **[Start here + Must do]**

**5.2.2 LoRA maths and architecture** (deliverable: LoRA implementation)

- `READ` [Hu et al. - LoRA: Low-Rank Adaptation (paper)](https://arxiv.org/abs/2106.09685)
- `READ` [Thinking Machines - LoRA Without Regret](https://thinkingmachines.ai/blog/lora/)
- `DO` [LLMs-from-scratch - Appendix E, LoRA from scratch](https://github.com/rasbt/LLMs-from-scratch) **[Start here + Must do]**

**5.2.3 PEFT and Hugging Face** (deliverable: Fine-tuning experiment)

- `DO` [PEFT quicktour](https://huggingface.co/docs/peft/quicktour) **[Start here + Must do]**
- `DO` [Unsloth docs (fast LoRA/QLoRA, free Colab notebooks)](https://unsloth.ai/docs)

**5.2.4 Training evaluation** (deliverable: Evaluation report)

- `DO` [EleutherAI lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) **[Start here + Must do]**
- `REF` [Hugging Face Evaluate docs](https://huggingface.co/docs/evaluate)

### 5.3 Advanced Fine-tuning (Weeks 20–21)

**5.3.1 Quantisation and QLoRA** (deliverable: Quantised model)

- `READ` [Dettmers et al. - QLoRA (paper)](https://arxiv.org/abs/2305.14314)
- `READ` [Hugging Face - Making LLMs accessible with bitsandbytes, 4-bit and QLoRA](https://huggingface.co/blog/4bit-transformers-bitsandbytes) **[Start here + Must do]**
- `REF` [bitsandbytes docs](https://huggingface.co/docs/bitsandbytes)

**5.3.2 Training optimisation, GPU memory** (deliverable: Cloud GPU experiment)

- `READ` [Transformers - Efficient training on a single GPU](https://huggingface.co/docs/transformers/perf_train_gpu_one) **[Start here + Must do]**
- `READ` [EleutherAI - Transformer Math 101 (memory and compute)](https://blog.eleuther.ai/transformer-math/)
- `READ` [Hugging Face - The Ultra-Scale Playbook](https://huggingface.co/spaces/nanotron/ultrascale-playbook)

**5.3.3 DPO and preference optimisation** (deliverable: Preference experiment)

- `READ` [Rafailov et al. - Direct Preference Optimization (paper)](https://arxiv.org/abs/2305.18290)
- `DO` [TRL - DPO Trainer](https://huggingface.co/docs/trl/dpo_trainer) **[Must do]**
- `READ` [Nathan Lambert - RLHF Book (free)](https://rlhfbook.com/) **[Start here]**

**5.3.4 Model merging, adapter deployment** (deliverable: Deployable model)

- `REF` [PEFT - LoRA guide (merge_and_unload, multiple adapters)](https://huggingface.co/docs/peft/developer_guides/lora) **[Start here + Must do]**
- `DO` [mergekit - model merging toolkit](https://github.com/arcee-ai/mergekit)
- `REF` [vLLM - LoRA adapters](https://docs.vllm.ai/en/latest/features/lora/)

**5.3.5 Base vs fine-tuned comparison** (deliverable: Final evaluation)

- `DO` [EleutherAI lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) **[Start here + Must do]**
- `REF` [Hugging Face LightEval](https://huggingface.co/docs/lighteval)
- `READ` [Hamel Husain - Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/)

**P5 Project: fine-tune a model for document metadata extraction** (deliverable: Fine-tuned model)

- `DO` [Unsloth docs (fine-tuning notebooks)](https://unsloth.ai/docs) **[Start here + Must do]**
- `REF` [TRL - SFT Trainer](https://huggingface.co/docs/trl/sft_trainer)
- `REF` [Pydantic (score extracted metadata against a schema)](https://pydantic.dev/docs/validation/latest/get-started/)

## Phase 6: Deployment and Production AI (Weeks 22–24)

### 6.1 Model Serving (Week 22)

**6.1.1 Inference architecture** (deliverable: Architecture diagram)

- `READ` [Lilian Weng - Large Transformer Model Inference Optimization](https://lilianweng.github.io/posts/2023-01-10-inference-optimization/)
- `READ` [Databricks - LLM Inference Performance Engineering](https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices) **[Start here + Must do]**
- `READ` [AI Engineering (Chip Huyen) - ch. 9, Inference optimization](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)

**6.1.2 Ollama and llama.cpp** (deliverable: Local inference service)

- `DO` [llama.cpp](https://github.com/ggml-org/llama.cpp)
- `DO` [Ollama](https://github.com/ollama/ollama) **[Start here + Must do]**

**6.1.3 vLLM and serving** (deliverable: vLLM deployment)

- `DO` [vLLM documentation](https://docs.vllm.ai/en/latest/) **[Start here]**
- `READ` [Kwon et al. - PagedAttention / vLLM (paper)](https://arxiv.org/abs/2309.06180)
- `REF` [vLLM - OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/openai_compatible_server/) **[Must do]**

**6.1.4 OpenAI-compatible APIs, streaming** (deliverable: Model API)

- `REF` [OpenAI API reference - Chat Completions (the de facto format)](https://developers.openai.com/api/reference/resources/chat) **[Start here]**
- `READ` [MDN - Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
- `REF` [FastAPI - Custom responses (StreamingResponse)](https://fastapi.tiangolo.com/advanced/custom-response/) **[Must do]**

### 6.2 Performance and Infrastructure (Week 23)

**6.2.1 GPU architecture and memory** (deliverable: GPU resource analysis)

- `READ` [Horace He - Making Deep Learning Go Brrrr From First Principles](https://horace.io/brrr_intro.html) **[Start here + Must do]**
- `READ` [Modal - GPU Glossary](https://modal.com/gpu-glossary)
- `READ` [EleutherAI - Transformer Math 101](https://blog.eleuther.ai/transformer-math/)

**6.2.2 Quantisation, batching, KV caching** (deliverable: Performance experiment)

- `READ` [Anyscale - Continuous batching for LLM inference](https://www.anyscale.com/blog/continuous-batching-llm-inference) **[Start here + Must do]**
- `READ` [Lilian Weng - Inference Optimization (KV cache, quantization)](https://lilianweng.github.io/posts/2023-01-10-inference-optimization/)
- `READ` [Kwon et al. - PagedAttention (KV cache memory)](https://arxiv.org/abs/2309.06180)

**6.2.3 Docker and production deployment** (deliverable: Containerised service)

- `DO` [Docker - Get started](https://docs.docker.com/learn/) **[Start here + Must do]**
- `REF` [Docker Compose docs](https://docs.docker.com/compose/)
- `REF` [NVIDIA Container Toolkit install guide](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)
- `REF` [vLLM - Using Docker](https://docs.vllm.ai/en/latest/deployment/docker/)

**6.2.4 Routing, concurrency, scalability** (deliverable: Model gateway)

- `DO` [LiteLLM Proxy (model gateway, routing, keys)](https://docs.litellm.ai/docs/simple_proxy) **[Start here + Must do]**
- `REF` [NGINX - HTTP load balancing](https://nginx.org/en/docs/http/load_balancing.html)
- `REF` [Python asyncio docs](https://docs.python.org/3/library/asyncio.html)

**6.2.5 Deploying to a cloud provider** (deliverable: One service running in the cloud, with secrets and a cost limit)

- `DO` [Google Cloud Run - Deploy a Python service](https://docs.cloud.google.com/run/docs/quickstarts/build-and-deploy/deploy-python-service) **[Start here + Must do]**
- `REF` [Azure Container Apps overview](https://learn.microsoft.com/en-us/azure/container-apps/overview)
- `REF` [Amazon ECS - Developer guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html)

### 6.3 Production Operations (Week 24)

**6.3.1 AI observability and tracing** (deliverable: Instrumented service)

- `DO` [OpenTelemetry - Python](https://opentelemetry.io/docs/languages/python/) **[Start here + Must do]**
- `REF` [OpenTelemetry - Generative AI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- `REF` [Langfuse docs](https://langfuse.com/docs)

**6.3.2 Prometheus, Grafana, metrics** (deliverable: Monitoring dashboard)

- `DO` [Prometheus - Getting started](https://prometheus.io/docs/prometheus/latest/getting_started/) **[Start here]**
- `REF` [Prometheus Python client](https://github.com/prometheus/client_python)
- `DO` [Grafana - Getting started](https://grafana.com/docs/grafana/latest/fundamentals/getting-started/) **[Must do]**

**6.3.3 Security, auth, model versioning** (deliverable: Secured service)

- `READ` [OWASP API Security Top 10](https://api-security.owasp.org/)
- `DO` [FastAPI - Security tutorial](https://fastapi.tiangolo.com/tutorial/security/) **[Start here + Must do]**
- `REF` [MLflow documentation (model registry, versioning)](https://mlflow.org/docs/latest/)

**6.3.4 Production readiness, failure management** (deliverable: Deployment runbook)

- `READ` [Google SRE book (free)](https://sre.google/sre-book/table-of-contents/)
- `READ` [Google SRE Workbook (free)](https://sre.google/workbook/table-of-contents/)
- `READ` [Eugene Yan - Patterns for Building LLM-based Systems](https://eugeneyan.com/writing/llm-patterns/) **[Start here + Must do]**

**P6 Project: self-hosted AI inference platform** (deliverable: Working platform)

- `DO` [vLLM - Using Docker](https://docs.vllm.ai/en/latest/deployment/docker/) **[Start here + Must do]**
- `DO` [LiteLLM Proxy](https://docs.litellm.ai/docs/simple_proxy)
- `REF` [Prometheus - Getting started](https://prometheus.io/docs/prometheus/latest/getting_started/)

## Capstone: Enterprise AI Platform (After Week 24 (about 4 weeks suggested))

### CAP Integration project

**C1 Model management: register and switch models** (deliverable: Feature working)

- `REF` [LiteLLM Proxy - model list and routing](https://docs.litellm.ai/docs/simple_proxy) **[Start here + Must do]**
- `REF` [MLflow documentation (model registry)](https://mlflow.org/docs/latest/)

**C2 Inference: consume locally hosted models** (deliverable: Feature working)

- `REF` [vLLM documentation](https://docs.vllm.ai/en/latest/) **[Start here + Must do]**
- `REF` [Ollama](https://github.com/ollama/ollama)

**C3 RAG: knowledge collections and retrieval** (deliverable: Feature working)

- `REF` [pgvector README](https://github.com/pgvector/pgvector)
- `DO` Reuse your Phase 3 project code **[Start here + Must do]**

**C4 Agents: configure and run workflows** (deliverable: Feature working)

- `REF` [LangGraph docs](https://docs.langchain.com/oss/python/langgraph/overview)
- `DO` Reuse your Phase 4 agent code **[Start here + Must do]**

**C5 MCP: register and connect servers** (deliverable: Feature working)

- `REF` [MCP docs - Build an MCP client](https://modelcontextprotocol.io/docs/develop/build-client) **[Start here + Must do]**
- `REF` [MCP spec - Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization)

**C6 API gateway: authenticated access** (deliverable: Feature working)

- `REF` [FastAPI - Security tutorial](https://fastapi.tiangolo.com/tutorial/security/) **[Start here]**
- `READ` [OWASP API Security Top 10](https://api-security.owasp.org/) **[Must do]**

**C7 Observability: monitor requests, agents, models** (deliverable: Feature working)

- `REF` [OpenTelemetry - Python](https://opentelemetry.io/docs/languages/python/) **[Start here + Must do]**
- `REF` [Langfuse docs](https://langfuse.com/docs)

**C8 Evaluation: model and RAG quality** (deliverable: Feature working)

- `REF` [Ragas documentation](https://docs.ragas.io/en/stable/) **[Start here + Must do]**
- `REF` [EleutherAI lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness)

**C9 Architecture and API documentation** (deliverable: Docs in repo)

- `READ` [The C4 model for architecture diagrams](https://c4model.com/) **[Start here]**
- `REF` [FastAPI - automatic OpenAPI docs](https://fastapi.tiangolo.com/tutorial/first-steps/) **[Must do]**

**C10 Deployment configuration and automated tests** (deliverable: Config and test suite)

- `REF` [pytest documentation](https://docs.pytest.org/en/stable/) **[Start here + Must do]**
- `REF` [GitHub Actions documentation](https://docs.github.com/en/actions)
- `REF` [Docker Compose docs](https://docs.docker.com/compose/)

**C11 Performance and evaluation report** (deliverable: Report)

- `READ` [AI Engineering (Chip Huyen) - evaluation and inference chapters](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) **[Start here + Must do]**
- `READ` [Databricks - LLM Inference Performance Engineering (metrics to report)](https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices)

**C12 End-to-end demo** (deliverable: Recorded or live demo)

- `REF` [OBS Studio (free screen recording)](https://obsproject.com/) **[Start here + Must do]**
