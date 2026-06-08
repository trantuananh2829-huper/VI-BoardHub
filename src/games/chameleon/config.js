export const CHAMELEON_CONFIG = {
  minPlayers: 3,
  maxPlayers: 8,
  phases: [
    'role_assignment',
    'clue',
    'discussion',
    'voting',
    'verdict',
    'final_guess',
    'game_over',
  ],
}

export const CHAMELEON_WORDS = {
  'Food & Drink': [
    'Pizza', 'Sushi', 'Coffee', 'Burger', 'Ice Cream',
    'Chocolate', 'Pasta', 'Pancake', 'Smoothie', 'Barbecue',
    'Taco', 'Pho', 'Salad', 'Curry', 'Ramen',
  ],
  Animals: [
    'Elephant', 'Penguin', 'Dolphin', 'Eagle', 'Tiger',
    'Octopus', 'Koala', 'Butterfly', 'Crocodile', 'Flamingo',
    'Panda', 'Cheetah', 'Jellyfish', 'Owl', 'Parrot',
  ],
  Sports: [
    'Football', 'Basketball', 'Swimming', 'Tennis', 'Boxing',
    'Cycling', 'Skiing', 'Yoga', 'Surfing', 'Archery',
    'Fencing', 'Badminton', 'Wrestling', 'Golf', 'Volleyball',
  ],
  Jobs: [
    'Doctor', 'Pilot', 'Chef', 'Firefighter', 'Detective',
    'Astronaut', 'Teacher', 'Artist', 'Engineer', 'Musician',
    'Journalist', 'Athlete', 'Scientist', 'Lawyer', 'Nurse',
  ],
  Technology: [
    'Robot', 'Internet', 'Smartphone', 'Drone', 'Keyboard',
    'Headphone', 'Camera', 'Microchip', 'Solar Panel', 'Video Game',
    'Rocket', 'Printer', 'Scanner', 'Database', 'Server',
  ],
}

export function getRandomWord() {
  const categories = Object.keys(CHAMELEON_WORDS)
  const category = categories[Math.floor(Math.random() * categories.length)]
  const words = CHAMELEON_WORDS[category]
  const word = words[Math.floor(Math.random() * words.length)]
  return { text: word, category }
}

export function getAllWordsFlat() {
  return Object.values(CHAMELEON_WORDS).flat()
}
