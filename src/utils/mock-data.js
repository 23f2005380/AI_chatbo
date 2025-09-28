// Minimal mock data for development without TMDB API key
export const MOCK_GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 35, name: "Comedy" },
];

export const MOCK_MOVIES = [
  {
    id: 1,
    name: "Mock Movie One",
    backdrop: null,
    poster: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8f5d7b0b6d6a7c8e2b2f4e4b8d8a1c6f",
    genres: ["Action", "Adventure"],
  },
  {
    id: 2,
    name: "Mock Movie Two",
    backdrop: null,
    poster: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=5c9c34b6b8a9b0c5a1f8c9d7e6b3a2c1",
    genres: ["Comedy"],
  },
  {
    id: 3,
    name: "Mock Movie Three",
    backdrop: null,
    poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=9b2a6fe0e0f1c2d3b4e5f6a7b8c9d0e1",
    genres: ["Action"],
  },
];
