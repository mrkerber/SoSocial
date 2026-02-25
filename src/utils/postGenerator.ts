export interface PostTemplate {
  id: string
  label: string
  emoji: string
  prompt: string
  generate: (input: string) => string
}

export const templates: PostTemplate[] = [
  {
    id: 'share',
    label: 'Share something',
    emoji: '📢',
    prompt: 'What do you want to share?',
    generate: (input: string) =>
      `Just wanted to share this with everyone — ${input} ✨`,
  },
  {
    id: 'experience',
    label: 'Share an experience',
    emoji: '🌟',
    prompt: 'Describe your experience',
    generate: (input: string) =>
      `Had such a great time — ${input}! Highly recommend 🙌`,
  },
  {
    id: 'recommendation',
    label: 'Recommend something',
    emoji: '👍',
    prompt: 'What would you like to recommend?',
    generate: (input: string) =>
      `If you haven't tried ${input} yet, you're seriously missing out! 🔥`,
  },
  {
    id: 'update',
    label: 'Life update',
    emoji: '📰',
    prompt: 'What\'s new in your life?',
    generate: (input: string) =>
      `Big news! ${input} 🎉 Couldn't be more excited to share this!`,
  },
  {
    id: 'question',
    label: 'Ask a question',
    emoji: '🤔',
    prompt: 'What do you want to ask your friends?',
    generate: (input: string) =>
      `Hey friends, quick question — ${input}? Drop your thoughts below! 👇`,
  },
  {
    id: 'appreciation',
    label: 'Show appreciation',
    emoji: '❤️',
    prompt: 'Who or what are you grateful for?',
    generate: (input: string) =>
      `Feeling incredibly grateful for ${input}. Thank you from the bottom of my heart 💕`,
  },
]

export interface PlatformLimit {
  name: string
  limit: number
  color: string
}

export const platformLimits: PlatformLimit[] = [
  { name: 'X / Twitter', limit: 280, color: '#1DA1F2' },
  { name: 'Instagram', limit: 2200, color: '#E1306C' },
  { name: 'Facebook', limit: 63206, color: '#1877F2' },
]

export function generatePost(templateId: string, input: string): string {
  const template = templates.find((t) => t.id === templateId)
  if (!template) return input
  return template.generate(input.trim())
}
