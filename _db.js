// Mock database with sample data for GraphQL server

export const games = [
  {
    id: "1",
    title: "The Legend of Zelda: Breath of the Wild",
    platform: ["Nintendo Switch", "Wii U"]
  },
  {
    id: "2", 
    title: "God of War",
    platform: ["PlayStation 4", "PlayStation 5", "PC"]
  },
  {
    id: "3",
    title: "Cyberpunk 2077",
    platform: ["PC", "PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X/S"]
  },
  {
    id: "4",
    title: "Super Mario Odyssey",
    platform: ["Nintendo Switch"]
  },
  {
    id: "5",
    title: "Hades",
    platform: ["PC", "Nintendo Switch", "PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X/S"]
  },
  {
    id: "6",
    title: "Minecraft",
    platform: ["PC", "Mobile", "PlayStation 4", "Xbox One", "Nintendo Switch"]
  }
];

export const reviews = [
  {
    id: "1",
    rating: 10,
    content: "Absolutely incredible open-world experience. The freedom to explore and solve puzzles in multiple ways is unmatched.",
    author_id: '1',
    game_id: '2'
  },
  {
    id: "2",
    rating: 9,
    content: "A masterpiece of storytelling and character development. Kratos has never been better.",
    author_id: '3',
    game_id: '2'
  },
  {
    id: "3",
    rating: 7,
    content: "Great concept and world-building, but the launch was rough. Much better after updates.",
    author_id: '2',
    game_id: '3'
  },
  {
    id: "4",
    rating: 9,
    content: "Pure platforming joy. Every level is a creative playground that brings out your inner child.",
    author_id: '5',
    game_id: '4'
  },
  {
    id: "5",
    rating: 10,
    content: "Perfect roguelike gameplay loop. The story integration is seamless and the combat feels amazing.",
    author_id: '7',
    game_id: '5'
  },
  {
    id: "6",
    rating: 8,
    content: "Endless creativity and fun. The perfect game for building and exploring with friends.",
    author_id: '4',
    game_id: '6'
  },
  {
    id: "7",
    rating: 8,
    content: "Breath of the Wild redefined what an open world could be. Physics-based gameplay at its finest.",
    author_id: '6',
    game_id: '1'
  },
  {
    id: "8",
    rating: 6,
    content: "Cyberpunk has potential but needed more time in development. The city design is impressive though.",
    author_id: '1',
    game_id: '3'
  }
];

export const authors = [
  {
    id: "1",
    name: "Alex Chen",
    verified: true
  },
  {
    id: "2", 
    name: "Jordan Smith",
    verified: false
  },
  {
    id: "3",
    name: "Taylor Rodriguez",
    verified: true
  },
  {
    id: "4",
    name: "Morgan Johnson",
    verified: false
  },
  {
    id: "5",
    name: "Casey Kim",
    verified: true
  },
  {
    id: "6",
    name: "Riley Parker",
    verified: false
  },
  {
    id: "7",
    name: "Dakota Williams",
    verified: true
  }
];

export default {
  games,
  reviews,
  authors
};