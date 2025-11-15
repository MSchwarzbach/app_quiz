import type { IQuiz } from '@/models/Quiz';

export class QuizDataProvider {
  private static quizzes: IQuiz[] = [
    {
      id: 'agent-fundamentals',
      title: 'Agent Fundamentals',
      description: 'Test your knowledge of AI agent design and implementation',
      questions: [
        {
          id: 1,
          question: 'What is the primary purpose of an AI agent?',
          options: [
            'To replace human workers',
            'To autonomously perform tasks and make decisions',
            'To store large amounts of data',
            'To create visual interfaces',
          ],
          correctAnswer: 1,
          explanation: 'AI agents are designed to autonomously perform tasks and make decisions based on their environment and goals.',
        },
        {
          id: 2,
          question: 'Which component is essential for an AI agent to learn from experience?',
          options: [
            'A graphical user interface',
            'A feedback mechanism',
            'A database connection',
            'A payment processor',
          ],
          correctAnswer: 1,
          explanation: 'A feedback mechanism allows agents to learn from their actions and improve over time.',
        },
        {
          id: 3,
          question: "What is 'context window' in relation to AI models?",
          options: [
            'The browser window where AI runs',
            'The maximum amount of text a model can process at once',
            'The time period for model training',
            'The user interface for model configuration',
          ],
          correctAnswer: 1,
          explanation: 'The context window defines how much information an AI model can consider in a single interaction.',
        },
        {
          id: 4,
          question: 'Which strategy helps manage limited context windows?',
          options: [
            'Adding more servers',
            'Using larger fonts',
            'Summarization and chunking',
            'Increasing screen resolution',
          ],
          correctAnswer: 2,
          explanation: 'Summarization and chunking help fit relevant information within context limits.',
        },
        {
          id: 5,
          question: "What is 'prompt engineering'?",
          options: [
            'Building physical AI hardware',
            'Designing effective instructions for AI models',
            'Creating user interfaces',
            'Managing cloud infrastructure',
          ],
          correctAnswer: 1,
          explanation: 'Prompt engineering is the practice of designing and optimizing inputs to get desired outputs from AI models.',
        },
      ],
    },
    {
      id: 'prompt-engineering',
      title: 'Prompt Engineering',
      description: 'Master the art of crafting effective prompts for AI systems',
      questions: [
        {
          id: 1,
          question: 'What is the main goal of prompt engineering?',
          options: [
            'To make prompts as long as possible',
            'To craft inputs that elicit desired outputs from language models',
            'To program AI models directly',
            'To reduce token usage at all costs',
          ],
          correctAnswer: 1,
          explanation: 'Prompt engineering focuses on crafting inputs (prompts) that effectively guide language models to produce desired, accurate, and useful outputs.',
        },
        {
          id: 2,
          question: 'Which technique involves providing examples in the prompt?',
          options: [
            'Zero-shot prompting',
            'Few-shot prompting',
            'Chain-of-thought prompting',
            'Temperature tuning',
          ],
          correctAnswer: 1,
          explanation: 'Few-shot prompting involves providing the model with a few examples of the task before asking it to perform a similar task, helping it understand the desired format and approach.',
        },
        {
          id: 3,
          question: 'What is "chain-of-thought" prompting?',
          options: [
            'Linking multiple prompts together',
            'Encouraging the model to show its reasoning process step-by-step',
            'Using blockchain technology in prompts',
            'Creating prompt templates',
          ],
          correctAnswer: 1,
          explanation: 'Chain-of-thought prompting encourages the model to break down complex problems and show intermediate reasoning steps, which often leads to more accurate results for multi-step tasks.',
        },
        {
          id: 4,
          question: 'What does "temperature" control in language model outputs?',
          options: [
            'The physical heat of the server',
            'The randomness or creativity of generated text',
            'The speed of generation',
            'The length of the output',
          ],
          correctAnswer: 1,
          explanation: 'Temperature is a parameter that controls the randomness of model outputs. Lower temperatures produce more deterministic and focused responses, while higher temperatures increase creativity and diversity.',
        },
        {
          id: 5,
          question: 'What is a "system prompt"?',
          options: [
            'A prompt used to debug the system',
            'An initial instruction that sets the behavior and role of the AI',
            'A prompt generated by the system automatically',
            'A command-line interface prompt',
          ],
          correctAnswer: 1,
          explanation: 'A system prompt is an initial instruction that defines the AI\'s role, behavior, constraints, and personality, setting the context for all subsequent interactions.',
        },
      ],
    },
    {
      id: 'model-selection',
      title: 'Model Selection',
      description: 'Learn how to choose the right AI model for your use case',
      questions: [
        {
          id: 1,
          question: 'What should be the PRIMARY consideration when selecting an AI model?',
          options: [
            'The model with the most parameters',
            'The alignment between model capabilities and task requirements',
            'The newest model available',
            'The model used by competitors',
          ],
          correctAnswer: 1,
          explanation: 'The most important factor in model selection is ensuring the model\'s capabilities align with your specific task requirements, considering factors like accuracy needs, latency, cost, and context length.',
        },
        {
          id: 2,
          question: 'What is a key tradeoff when choosing larger models?',
          options: [
            'They are always faster',
            'Higher capability but increased cost and latency',
            'They use less memory',
            'They require no fine-tuning',
          ],
          correctAnswer: 1,
          explanation: 'Larger models typically offer higher capabilities and better performance but come with increased computational cost, higher latency, and greater resource requirements.',
        },
        {
          id: 3,
          question: 'What is "context window" in language models?',
          options: [
            'The time window for model training',
            'The maximum amount of text the model can process at once',
            'The user interface window',
            'The model\'s memory cache',
          ],
          correctAnswer: 1,
          explanation: 'The context window refers to the maximum amount of text (measured in tokens) that a language model can process in a single request, including both input and output.',
        },
        {
          id: 4,
          question: 'When would you choose a specialized model over a general-purpose one?',
          options: [
            'Never, general models are always better',
            'When you need optimized performance for a specific domain or task',
            'Only when general models are unavailable',
            'When you want to save on training costs',
          ],
          correctAnswer: 1,
          explanation: 'Specialized models are preferable when you need optimized performance, accuracy, or efficiency for specific domains or tasks, as they are trained specifically for those use cases.',
        },
        {
          id: 5,
          question: 'What does "inference cost" refer to?',
          options: [
            'The cost to train a model',
            'The computational cost of running a model to generate outputs',
            'The cost of storing model weights',
            'The price of the API subscription',
          ],
          correctAnswer: 1,
          explanation: 'Inference cost refers to the computational resources and expenses required to run a trained model to generate outputs for new inputs, which is an ongoing operational cost.',
        },
      ],
    },
  ];

  static getAllQuizzes(): IQuiz[] {
    return this.quizzes;
  }

  static getQuizById(id: string): IQuiz | undefined {
    return this.quizzes.find((quiz) => quiz.id === id);
  }
}

