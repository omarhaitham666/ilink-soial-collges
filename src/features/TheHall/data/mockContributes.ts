
import type { Contributor } from "../types/contrbiterType";

export const mockContributors: Contributor[] = [
  {
    id: 1,
    name: "Mostafa Adel",
    role: "Frontend Contributor",
    subtitle: "Improving the user experience",
    image: "https://i.pravatar.cc/600?img=14",
    badge: "01",
    contributions: ["UI Components", "Responsive Design", "Bug Fixes"],
  },
  {
    id: 2,
    name: "Laila Ahmed",
    role: "Design Contributor",
    subtitle: "Bringing ideas to life",
    image: "https://i.pravatar.cc/600?img=48",
    badge: "02",
    contributions: ["UI Design", "Prototypes", "Visual Identity"],
  },
  {
    id: 3,
    name: "Karim Samir",
    role: "Backend Contributor",
    subtitle: "Strengthening platform functionality",
    image: "https://i.pravatar.cc/600?img=15",
    badge: "03",
    contributions: ["API Integration", "Database", "Optimization"],
  },
  {
    id: 4,
    name: "Nour Hassan",
    role: "Community Contributor",
    subtitle: "Helping the community grow",
    image: "https://i.pravatar.cc/600?img=49",
    badge: "04",
    contributions: ["Content", "Community Support", "Feedback"],
  },
];
