export function calculateReadingTime(text: string): number {
  // Average reading speed is 200-250 words per minute
  // We'll use 225 words per minute as the average
  const wordsPerMinute = 225
  
  // Remove HTML tags and count words
  const cleanText = text.replace(/<[^>]*>/g, '')
  const wordCount = cleanText.trim().split(/\s+/).length
  
  // Calculate reading time in minutes
  const readingTime = Math.ceil(wordCount / wordsPerMinute)
  
  return readingTime
}