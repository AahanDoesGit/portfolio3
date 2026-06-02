export interface Project {
    id: number;
    title: string;
    description: string;
    longDescription: string;
    technologies: string[];
    image: string;
    category: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Project One",
        description: "A short description of your first project",
        longDescription: "A more detailed description of your first project. What problem did it solve? What was your role? What were the key features?",
        technologies: ["Tech 1", "Tech 2", "Tech 3"],
        image: "/projects/placeholder.png",
        category: "Category 1"
    },
    {
        id: 2,
        title: "Project Two",
        description: "A short description of your second project",
        longDescription: "A more detailed description of your second project. What problem did it solve? What was your role? What were the key features?",
        technologies: ["Tech 1", "Tech 2", "Tech 3"],
        image: "/projects/placeholder.png",
        category: "Category 2"
    }
];
