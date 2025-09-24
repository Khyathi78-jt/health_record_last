// Comprehensive knowledge base for accurate chatbot responses
export interface KnowledgeEntry {
  category: string
  keywords: string[]
  response: string
  followUp?: string[]
}

export const knowledgeBase: KnowledgeEntry[] = [
  // Technology & Programming
  {
    category: "programming",
    keywords: [
      "javascript",
      "js",
      "react",
      "nextjs",
      "next.js",
      "typescript",
      "ts",
      "programming",
      "code",
      "coding",
      "development",
      "web development",
    ],
    response:
      "I can help with JavaScript, TypeScript, React, Next.js, and web development! JavaScript is a versatile programming language used for both frontend and backend development. React is a popular library for building user interfaces, while Next.js is a React framework that provides server-side rendering, routing, and many other features out of the box. TypeScript adds static typing to JavaScript, making code more reliable and maintainable.",
    followUp: [
      "Would you like help with a specific coding problem?",
      "Are you working on a particular project?",
      "Do you need help with React components or Next.js features?",
    ],
  },
  {
    category: "programming",
    keywords: ["python", "machine learning", "ml", "ai", "artificial intelligence", "data science", "pandas", "numpy"],
    response:
      "Python is excellent for AI, machine learning, and data science! It has powerful libraries like NumPy for numerical computing, Pandas for data manipulation, Scikit-learn for machine learning, and TensorFlow/PyTorch for deep learning. Python's simple syntax makes it perfect for rapid prototyping and complex data analysis tasks.",
    followUp: [
      "Are you working on a specific ML project?",
      "Do you need help with data analysis?",
      "Would you like to know about specific Python libraries?",
    ],
  },
  {
    category: "programming",
    keywords: ["html", "css", "styling", "frontend", "responsive", "design", "ui", "user interface"],
    response:
      "HTML and CSS are the foundation of web development! HTML provides the structure and content, while CSS handles the styling and layout. Modern CSS includes powerful features like Flexbox and Grid for layouts, CSS Variables for theming, and media queries for responsive design. Good UI design focuses on usability, accessibility, and visual hierarchy.",
    followUp: [
      "Need help with responsive design?",
      "Working on a specific layout challenge?",
      "Want to learn about CSS Grid or Flexbox?",
    ],
  },

  // Science & Mathematics
  {
    category: "science",
    keywords: ["physics", "quantum", "relativity", "mechanics", "thermodynamics", "electromagnetism"],
    response:
      "Physics is the fundamental science that studies matter, energy, and their interactions. It includes classical mechanics (motion and forces), thermodynamics (heat and energy), electromagnetism (electric and magnetic phenomena), and modern physics including quantum mechanics and relativity. These principles govern everything from subatomic particles to the largest structures in the universe.",
    followUp: [
      "Interested in a specific area of physics?",
      "Need help with physics problems?",
      "Want to learn about quantum mechanics or relativity?",
    ],
  },
  {
    category: "science",
    keywords: ["mathematics", "math", "calculus", "algebra", "geometry", "statistics", "probability"],
    response:
      "Mathematics is the language of science and logic! It includes algebra (working with variables and equations), geometry (shapes and spatial relationships), calculus (rates of change and areas), statistics (analyzing data), and probability (measuring uncertainty). Math is essential for science, engineering, economics, and many other fields.",
    followUp: [
      "Working on specific math problems?",
      "Need help with calculus or statistics?",
      "Interested in mathematical applications?",
    ],
  },
  {
    category: "science",
    keywords: ["biology", "genetics", "evolution", "ecology", "molecular biology", "cell biology"],
    response:
      "Biology is the study of life and living organisms! It encompasses genetics (heredity and DNA), evolution (how species change over time), ecology (interactions between organisms and environment), molecular biology (biological processes at the molecular level), and cell biology (structure and function of cells). Modern biology integrates with chemistry, physics, and computer science.",
    followUp: [
      "Interested in genetics or evolution?",
      "Want to learn about ecology?",
      "Need help with biology concepts?",
    ],
  },

  // History & Culture
  {
    category: "history",
    keywords: ["history", "historical", "ancient", "medieval", "renaissance", "world war", "civilization"],
    response:
      "History helps us understand how human societies developed over time. From ancient civilizations like Egypt, Greece, and Rome, through the medieval period, Renaissance, Industrial Revolution, to modern times, each era brought significant changes in technology, culture, politics, and social structures. Understanding history provides context for current events and human behavior.",
    followUp: [
      "Interested in a specific time period?",
      "Want to learn about particular civilizations?",
      "Curious about historical events or figures?",
    ],
  },
  {
    category: "culture",
    keywords: ["culture", "art", "music", "literature", "philosophy", "religion", "society"],
    response:
      "Culture encompasses the arts, beliefs, customs, and social behaviors of human societies. Art and music express creativity and emotion, literature preserves stories and ideas, philosophy explores fundamental questions about existence and ethics, and religion provides spiritual frameworks. These elements shape how societies develop and how individuals understand their place in the world.",
    followUp: [
      "Interested in specific art forms or literature?",
      "Want to explore philosophical questions?",
      "Curious about different cultural traditions?",
    ],
  },

  // Business & Economics
  {
    category: "business",
    keywords: ["business", "entrepreneurship", "startup", "marketing", "finance", "economics", "investment"],
    response:
      "Business involves creating value through products or services. Entrepreneurship is about identifying opportunities and building ventures, marketing connects products with customers, finance manages money and investments, and economics studies how societies allocate resources. Successful businesses understand their market, customers, competition, and financial fundamentals.",
    followUp: [
      "Starting a business or have business questions?",
      "Need help with marketing strategies?",
      "Interested in finance or investment topics?",
    ],
  },

  // Health & Wellness
  {
    category: "health",
    keywords: ["health", "fitness", "nutrition", "exercise", "wellness", "mental health", "diet"],
    response:
      "Health and wellness involve physical, mental, and social well-being. Regular exercise strengthens the body and improves mood, good nutrition provides essential nutrients, adequate sleep supports recovery and cognitive function, and stress management maintains mental health. A balanced approach to wellness includes all these elements plus social connections and purposeful activities.",
    followUp: [
      "Looking for fitness or nutrition advice?",
      "Interested in mental health topics?",
      "Want tips for healthy lifestyle habits?",
    ],
  },

  // General Knowledge
  {
    category: "general",
    keywords: ["weather", "climate", "environment", "sustainability", "renewable energy"],
    response:
      "Weather and climate significantly impact our daily lives and long-term planning. Climate change is driven by greenhouse gas emissions, leading to rising temperatures, changing precipitation patterns, and more extreme weather events. Sustainability involves meeting current needs without compromising future generations, often through renewable energy, efficient resource use, and environmental protection.",
    followUp: [
      "Interested in climate science?",
      "Want to learn about renewable energy?",
      "Looking for sustainability tips?",
    ],
  },
  {
    category: "general",
    keywords: ["space", "astronomy", "planets", "stars", "universe", "nasa", "exploration"],
    response:
      "Space exploration has revealed incredible discoveries about our universe! Our solar system contains eight planets, countless asteroids and comets, while beyond lie billions of stars, galaxies, and mysterious phenomena like black holes and dark matter. Space agencies like NASA continue pushing the boundaries of human knowledge and capability through missions to Mars, the Moon, and deep space.",
    followUp: [
      "Curious about specific planets or space missions?",
      "Want to learn about stars and galaxies?",
      "Interested in space exploration history?",
    ],
  },

  // How-to and Practical
  {
    category: "practical",
    keywords: ["how to", "tutorial", "guide", "learn", "study", "tips", "advice", "help"],
    response:
      "I'm here to help with practical guidance! Whether you're learning a new skill, solving a problem, or looking for tips to improve something, I can provide step-by-step instructions, best practices, and helpful advice. The key to learning anything new is breaking it down into manageable steps, practicing regularly, and staying curious.",
    followUp: [
      "What specific skill or topic would you like help with?",
      "Are you looking for study tips or learning strategies?",
      "Need guidance on a particular project or task?",
    ],
  },
]

export function findBestMatch(query: string): KnowledgeEntry | null {
  const lowerQuery = query.toLowerCase()

  // Find entries where keywords match the query
  const matches = knowledgeBase.filter((entry) =>
    entry.keywords.some((keyword) => lowerQuery.includes(keyword) || keyword.includes(lowerQuery)),
  )

  if (matches.length === 0) return null

  // Score matches based on keyword relevance
  const scoredMatches = matches.map((entry) => {
    const score = entry.keywords.reduce((acc, keyword) => {
      if (lowerQuery.includes(keyword)) return acc + keyword.length
      if (keyword.includes(lowerQuery)) return acc + lowerQuery.length
      return acc
    }, 0)
    return { entry, score }
  })

  // Return the highest scoring match
  scoredMatches.sort((a, b) => b.score - a.score)
  return scoredMatches[0].entry
}

export function getGeneralResponse(query: string): string {
  const responses = [
    "That's a great question! While I don't have specific information about that topic in my knowledge base, I'd be happy to help you think through it or provide general guidance.",
    "I appreciate your question! Though I don't have detailed information on that specific topic, I can try to help you approach it from different angles or suggest related areas I might be able to assist with.",
    "Interesting question! While that's outside my current knowledge base, I'm designed to help with a wide range of topics including technology, science, history, business, health, and practical how-to questions.",
    "Thank you for asking! I may not have specific expertise in that area, but I'm knowledgeable about programming, science, mathematics, history, business, health, and many practical topics. Is there something related I could help with?",
  ]

  return responses[Math.floor(Math.random() * responses.length)]
}
