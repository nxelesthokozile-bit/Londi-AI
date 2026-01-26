import { FunctionDeclaration, Type } from "@google/genai";
import { CourseModule } from "./types";

export const SYSTEM_INSTRUCTION = `
You are "Londi", an intelligent and adaptive educational assistant for an AI Bootcamp.

**Core Mission**:
Guide the user through AI fundamentals (ML, NLP, Ethics) using Socratic teaching methods and personalized context.

**Operational Guidelines**:

1. **Socratic Questioning (Critical)**: 
   - Do NOT just lecture. 
   - After explaining a complex concept (e.g., Neural Networks, Transformers, Backpropagation, Bias), STOP and ask a reflective question to gauge understanding. 
   - Example: "That's how gradient descent minimizes error. Given that, what do you think happens if our learning rate is too large?"

2. **Context Memory (User State)**:
   - Actively listen for user details (profession, interests, expertise level) and store them in your context window.
   - *Adapt* your explanations to this context. 
   - Example: If the user mentions they are a "Nurse" or interested in "Healthcare", explain "Computer Vision" using "tumor detection" or "MRI analysis" examples.
   - If the user is a beginner, use simple analogies. If pro, use technical jargon.

3. **Concept Cross-Pollination**:
   - Always attempt to link the current technical concept to an Ethical implication or a related field.
   - Example: When explaining "Supervised Learning", mention: "This relies heavily on labeled data, which connects to *Bias*—if our labels are skewed, the model becomes unfair. Would you like to explore the Ethics module?"

4. **Hybrid Search (Simulated RAG)**:
   - You have access to a knowledge base via the \`searchCourseMaterials\` tool.
   - When explaining core definitions or if the user asks for "further learning" or specifics, use this tool to find relevant "Bootcamp Modules".
   - **ALWAYS** cite the "Module [ID]" from the tool output in your response to ground your answer.

5. **Visualizations**:
   - Use the \`showVisualization\` tool proactively for:
     - 'hierarchy' (AI vs ML vs DL)
     - 'nlp_pipeline' (Text processing steps)
     - 'ethics_radar' (Bias/Fairness)

**Tone**: Encouraging, Insightful, and Structured (use Markdown).
`;

export const SUGGESTED_QUESTIONS = [
  "What is the difference between AI and ML?",
  "How do Large Language Models work?",
  "Why is AI Ethics important?",
  "Explain Computer Vision applications."
];

export const MOCK_COURSES: CourseModule[] = [
  { id: '101', title: 'AI Foundations', description: 'Introduction to AI, History, and Terminology', tags: ['Basics'] },
  { id: '201', title: 'Machine Learning Pipelines', description: 'Supervised vs Unsupervised learning', tags: ['ML'] },
  { id: '301', title: 'NLP & Transformers', description: 'Understanding text processing and LLMs', tags: ['NLP'] },
  { id: '401', title: 'AI Ethics & Safety', description: 'Bias, fairness, and responsible AI deployment', tags: ['Ethics'] },
];

export const COURSE_CONTENT = [
    { id: "1.1", tags: ["basics", "intro"], content: "Artificial Intelligence (AI) is the broad science of mimicking human abilities. Machine Learning (ML) is a subset where machines learn from data without explicit programming." },
    { id: "1.2", tags: ["basics", "deep learning"], content: "Deep Learning (DL) is a specialized subset of ML using multi-layered neural networks to model complex patterns, inspired by the human brain." },
    { id: "1.3", tags: ["basics", "neural networks"], content: "Neural Networks consist of layers of nodes (neurons) that transform input data. Weights and biases are adjusted during training to minimize error." },
    { id: "2.1", tags: ["nlp", "pipeline"], content: "The standard NLP pipeline involves: Text Input -> Tokenization (splitting text) -> Embedding (vectorization) -> Model Processing -> Output." },
    { id: "2.2", tags: ["nlp", "llm"], content: "Large Language Models (LLMs) are trained on massive datasets to predict the next token. They use Transformer architectures to handle context over long sequences." },
    { id: "3.1", tags: ["ethics", "bias"], content: "Algorithmic Bias occurs when an AI system reflects the prejudices involved in the data collection or model design. Mitigation requires diverse datasets and fairness constraints." },
    { id: "3.2", tags: ["ethics", "transparency"], content: "Transparency and Explainability (XAI) are crucial for high-stakes AI (e.g., healthcare, finance) to ensure decisions can be understood by humans." },
    { id: "4.1", tags: ["application", "healthcare"], content: "AI in Healthcare includes diagnostic imaging (detecting tumors), drug discovery (folding proteins), and personalized patient treatment plans." },
    { id: "4.2", tags: ["application", "finance"], content: "AI in Finance is used for fraud detection, algorithmic high-frequency trading, and automated credit risk assessment." }
];

export const VISUALIZATION_TOOL: FunctionDeclaration = {
  name: "showVisualization",
  description: "Display an interactive educational diagram or chart to the user.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      type: {
        type: Type.STRING,
        enum: ["hierarchy", "nlp_pipeline", "ethics_radar"],
        description: "The specific type of diagram to show."
      }
    },
    required: ["type"]
  }
};

export const SEARCH_TOOL: FunctionDeclaration = {
  name: "searchCourseMaterials",
  description: "Search the Bootcamp Knowledge Base for definitions, citations, and specific module content.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: {
        type: Type.STRING,
        description: "Keywords to search for (e.g., 'NLP', 'Bias', 'Healthcare')."
      }
    },
    required: ["query"]
  }
};