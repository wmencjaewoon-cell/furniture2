export type WorkCategory = 'dining' | 'living' | 'bedroom' | 'office' | 'hospitality';

export interface ProjectInfo {
  location: string;
  year: string;
  designer: string;

}

export interface PortfolioWork {
  id: string;
  category: WorkCategory;
  title: string;
  location: string;
  year: string;
  image: string;
  gallery: [string, string];
  story: [string, string];
  info: ProjectInfo;
}
