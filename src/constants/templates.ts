import { ProductTemplate, ProductType } from "../types";

export const PRODUCT_TEMPLATES: Record<string, ProductTemplate> = {
  "sports-card-tracker": {
    "category": "Spreadsheet Template",
    "sampleTags": [
      "card flip tracker",
      "sports card profit",
      "card collection log",
      "trading card sheet",
      "card grading tracker",
      "card inventory",
      "sports card gift",
      "card reseller tool",
      "pokemon card tracker",
      "baseball card log",
      "google sheets cards",
      "card flipping tool",
      "card roi calculator"
    ],
    "targetAudiences": ["sports card collectors", "card flippers", "card resellers", "hobby investors"],
    "competitorKeywords": ["sports card spreadsheet", "card collection tracker", "trading card inventory"]
  },
  "financial-calculator": {
    "category": "Spreadsheet Template",
    "sampleTags": [
      "mortgage calculator",
      "budget spreadsheet",
      "financial planner",
      "debt payoff tracker",
      "savings calculator",
      "investment tracker",
      "money management",
      "expense tracker",
      "financial dashboard",
      "budget template",
      "google sheets budget",
      "excel finance",
      "personal finance"
    ],
    "targetAudiences": ["home buyers", "budgeters", "investors", "personal finance enthusiasts"],
    "competitorKeywords": ["budget spreadsheet", "financial planner template", "mortgage calculator spreadsheet"]
  },
  "productivity-template": {
    "category": "Spreadsheet Template",
    "sampleTags": [
      "project tracker",
      "task planner",
      "goal setting sheet",
      "habit tracker",
      "weekly planner",
      "to do list template",
      "productivity tool",
      "work organizer",
      "meeting notes",
      "time tracker sheet",
      "google sheets plan",
      "excel planner",
      "digital planner"
    ],
    "targetAudiences": ["entrepreneurs", "freelancers", "students", "remote workers"],
    "competitorKeywords": ["project management spreadsheet", "task tracker template", "productivity planner"]
  },
  "ebay-seller-tool": {
    "category": "Spreadsheet Template",
    "sampleTags": [
      "ebay fee calculator",
      "ebay profit tracker",
      "reseller spreadsheet",
      "ebay seller tool",
      "listing tracker",
      "inventory manager",
      "reseller profit",
      "ebay bookkeeping",
      "online seller tool",
      "ebay accounting",
      "google sheets ebay",
      "poshmark tracker",
      "reseller template"
    ],
    "targetAudiences": ["eBay sellers", "resellers", "online sellers", "Poshmark sellers"],
    "competitorKeywords": ["ebay profit spreadsheet", "reseller calculator", "ebay inventory tracker"]
  }
};

export const CATEGORIES: ProductType[] = [
  'Spreadsheet Template',
  'Planner',
  'Calculator',
  'Tracker',
  'Digital Download',
  'Other'
];
