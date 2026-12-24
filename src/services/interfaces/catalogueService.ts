import { FilmItem, PhotographyService, ServiceCategory, StoryItem } from '../../types';

export interface IPhotographyCatalogueService {
  getAllServices(): PhotographyService[];
  getServiceBySlug(slug: string): PhotographyService | undefined;
  getServicesByCategory(category: 'All' | ServiceCategory): PhotographyService[];
  getRelatedServices(currentSlug: string, limit?: number): PhotographyService[];
  getStories(): StoryItem[];
  getFilms(): FilmItem[];
}
