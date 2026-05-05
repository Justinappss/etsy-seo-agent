export type ProductType = 
  | 'Spreadsheet Template' 
  | 'Planner' 
  | 'Calculator' 
  | 'Tracker' 
  | 'Digital Download' 
  | 'Other';

export interface EtsyListing {
  id: string;
  title: string;
  tags: string[];
  description: string;
  category: ProductType;
  targetAudience: string;
  price: number;
  lastUpdated: string;
}

export interface SEOScore {
  total: number;
  factors: {
    titleQuality: number;
    tagOptimization: number;
    descriptionQuality: number;
    keywordCoverage: number;
    listingCompleteness: number;
  };
  feedback: {
    title: string[];
    tags: string[];
    description: string[];
    general: string[];
  };
}

export interface ProductTemplate {
  category: ProductType;
  sampleTags: string[];
  targetAudiences: string[];
  competitorKeywords: string[];
}
