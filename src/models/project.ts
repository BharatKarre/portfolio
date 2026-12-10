export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  gitHubUrl: string;
  liveDemoUrl: string;
  imageUrl: string;
  isFeatured: boolean;
}