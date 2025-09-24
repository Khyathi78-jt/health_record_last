import { findBestMatch, getGeneralResponse } from "./knowledge-base"

export interface ChatMessage {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
  attachments?: Array<{
    type: "image" | "file"
    name: string
    url: string
    size?: number
  }>
}

export function generateIntelligentResponse(userMessage: string, attachments: ChatMessage["attachments"] = []): string {
  // Handle attachments first
  if (attachments && attachments.length > 0) {
    return handleAttachments(attachments, userMessage)
  }

  // Handle common conversational patterns
  const lowerMessage = userMessage.toLowerCase().trim()

  // Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)/.test(lowerMessage)) {
    return "Hello! I'm your AI assistant, ready to help with questions about technology, science, history, business, health, and much more. What would you like to know today?"
  }

  // Gratitude
  if (/^(thank|thanks|appreciate)/.test(lowerMessage)) {
    return "You're very welcome! I'm here whenever you need help or have questions. Feel free to ask me about anything!"
  }

  // Help requests
  if (/^(help|what can you|what do you)/.test(lowerMessage)) {
    return "I can help you with a wide variety of topics! I'm knowledgeable about:\n\n• Programming & Web Development (JavaScript, React, Python, etc.)\n• Science & Mathematics (Physics, Biology, Math concepts)\n• History & Culture (Historical events, art, literature)\n• Business & Economics (Entrepreneurship, marketing, finance)\n• Health & Wellness (Fitness, nutrition, mental health)\n• General knowledge and practical how-to questions\n\nWhat specific topic interests you?"
  }

  // Capability questions
  if (lowerMessage.includes("what are you") || lowerMessage.includes("who are you")) {
    return "I'm an AI assistant designed to provide helpful, accurate information across many topics. I can answer questions, explain concepts, provide guidance, and help you learn new things. I'm particularly good with technology, science, history, business, and practical advice. How can I assist you today?"
  }

  // Try to find a knowledge base match
  const match = findBestMatch(userMessage)
  if (match) {
    let response = match.response

    // Add follow-up questions if available
    if (match.followUp && match.followUp.length > 0) {
      const randomFollowUp = match.followUp[Math.floor(Math.random() * match.followUp.length)]
      response += `\n\n${randomFollowUp}`
    }

    return response
  }

  // Handle specific question patterns
  if (lowerMessage.includes("how to") || lowerMessage.includes("how do")) {
    return handleHowToQuestion(userMessage)
  }

  if (lowerMessage.includes("what is") || lowerMessage.includes("what are")) {
    return handleDefinitionQuestion(userMessage)
  }

  if (lowerMessage.includes("why") || lowerMessage.includes("explain")) {
    return handleExplanationQuestion(userMessage)
  }

  // Fallback to general response
  return getGeneralResponse(userMessage)
}

function handleAttachments(attachments: NonNullable<ChatMessage["attachments"]>, message: string): string {
  const imageCount = attachments.filter((a) => a.type === "image").length
  const fileCount = attachments.filter((a) => a.type === "file").length

  let response = "I can see you've shared "

  if (imageCount > 0) {
    response += `${imageCount} image${imageCount > 1 ? "s" : ""}`
  }
  if (fileCount > 0) {
    if (imageCount > 0) response += " and "
    response += `${fileCount} file${fileCount > 1 ? "s" : ""}`
  }

  response += " with me. "

  if (imageCount > 0) {
    response +=
      "I can analyze images to describe content, identify objects, read text, and answer questions about what I see. "
  }

  if (fileCount > 0) {
    response +=
      "For documents and files, I can help analyze content, extract information, and provide insights based on the data. "
  }

  if (message.trim()) {
    response += `\n\nRegarding your question: "${message}" - I'd be happy to help analyze this in the context of your uploaded files. `
  }

  response += "What specific information would you like me to help you with?"

  return response
}

function handleHowToQuestion(question: string): string {
  const lowerQuestion = question.toLowerCase()

  if (lowerQuestion.includes("learn") || lowerQuestion.includes("study")) {
    return "Great question about learning! Here are some effective strategies:\n\n• Break complex topics into smaller, manageable pieces\n• Practice active recall by testing yourself regularly\n• Use multiple learning methods (reading, writing, discussing, doing)\n• Set specific, achievable goals and track progress\n• Find connections between new information and what you already know\n• Take regular breaks to help consolidate memory\n\nWhat specific subject or skill are you looking to learn?"
  }

  if (lowerQuestion.includes("code") || lowerQuestion.includes("program")) {
    return "Learning to code is an exciting journey! Here's how to get started:\n\n• Choose a beginner-friendly language (Python, JavaScript, or Scratch)\n• Start with basic concepts: variables, loops, functions, and conditionals\n• Practice with small projects and coding challenges\n• Build real projects to apply what you learn\n• Join coding communities and don't be afraid to ask questions\n• Use online resources like freeCodeCamp, Codecademy, or MDN\n\nWhat type of programming interests you most?"
  }

  return "I'd be happy to help with step-by-step guidance! Could you be more specific about what you'd like to learn how to do? I can provide detailed instructions for many topics including technology, learning strategies, problem-solving approaches, and practical skills."
}

function handleDefinitionQuestion(question: string): string {
  const lowerQuestion = question.toLowerCase()

  // Extract the term being asked about
  const whatIsMatch = lowerQuestion.match(/what is (.+?)(\?|$)/)
  const whatAreMatch = lowerQuestion.match(/what are (.+?)(\?|$)/)

  const term = whatIsMatch?.[1] || whatAreMatch?.[1] || ""

  if (term) {
    // Try to find a match in our knowledge base
    const match = findBestMatch(term)
    if (match) {
      return `Great question about ${term}! ${match.response}`
    }
  }

  return `I'd be happy to explain that concept! Could you provide a bit more context about what specifically you'd like to understand? I can help define and explain topics in technology, science, business, history, and many other areas.`
}

function handleExplanationQuestion(question: string): string {
  const lowerQuestion = question.toLowerCase()

  if (lowerQuestion.includes("why") && lowerQuestion.includes("important")) {
    return "That's a thoughtful question about importance and relevance! Understanding 'why' something matters often involves looking at:\n\n• Its practical applications and real-world impact\n• How it connects to other concepts or systems\n• The problems it solves or opportunities it creates\n• Its historical significance or future potential\n\nWhat specific topic would you like me to explain the importance of?"
  }

  return "I'd love to provide a detailed explanation! Could you be more specific about what you'd like me to explain? I can break down complex topics, provide context, and help you understand the underlying principles in areas like science, technology, history, business, and more."
}
