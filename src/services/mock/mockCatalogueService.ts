import { PHOTOGRAPHY_SERVICES } from '../../data/servicesCatalogue';
import { FEATURED_STORIES, SHOWREEL_FILMS } from '../../data/mockData';
import { FilmItem, PhotographyService, ServiceCategory, StoryItem } from '../../types';
import { IPhotographyCatalogueService } from '../interfaces/catalogueService';

class MockCatalogueService implements IPhotographyCatalogueService {
  getAllServices(): PhotographyService[] {
    return [...PHOTOGRAPHY_SERVICES].sort((a, b) => a.displayOrder - b.displayOrder);
  }

  getServiceBySlug(slug: string): PhotographyService | undefined {
    return PHOTOGRAPHY_SERVICES.find((service) => service.slug === slug);
  }

  getServicesByCategory(category: 'All' | ServiceCategory): PhotographyService[] {
    const ordered = this.getAllServices();
    if (category === 'All') return ordered;
    return ordered.filter((service) => service.category === category);
  }

  getRelatedServices(currentSlug: string, limit = 3): PhotographyService[] {
    const current = this.getServiceBySlug(currentSlug);
    const others = this.getAllServices().filter((s) => s.slug !== currentSlug);
    if (!current) return others.slice(0, limit);
    const sameCategory = others.filter((s) => s.category === current.category);
    const rest = others.filter((s) => s.category !== current.category);
    return [...sameCategory, ...rest].slice(0, limit);
  }

  getStories(): StoryItem[] {
    return FEATURED_STORIES;
  }

  getFilms(): FilmItem[] {
    return SHOWREEL_FILMS;
  }
}

export const catalogueService: IPhotographyCatalogueService = new MockCatalogueService();
