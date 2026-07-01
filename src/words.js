export const ANSWER_WORDS = [
  "apple", "beach", "chair", "dance", "eagle", "flame", "grape", "house",
  "image", "joker", "knife", "lemon", "mango", "novel", "ocean", "piano",
  "quilt", "river", "stone", "tiger", "uncle", "vivid", "water", "xerox",
  "yacht", "zebra", "bread", "cloud", "dream", "earth", "field", "ghost",
  "happy", "ideal", "jolly", "knock", "light", "money", "north", "orbit",
  "pearl", "queen", "robot", "smile", "trust", "unity", "vapor", "world",
  "young", "zonal"
]

export function getRandomAnswer() {
  const index = Math.floor(Math.random() * ANSWER_WORDS.length)
  return ANSWER_WORDS[index]
}