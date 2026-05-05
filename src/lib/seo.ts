import { EtsyListing, SEOScore } from "../types";

export function analyzeListing(listing: EtsyListing): SEOScore {
  let factors = {
    titleQuality: 0,
    tagOptimization: 0,
    descriptionQuality: 0,
    keywordCoverage: 0,
    listingCompleteness: 0,
  };

  let feedback = {
    title: [] as string[],
    tags: [] as string[],
    description: [] as string[],
    general: [] as string[],
  };

  // 1. Title Quality (25%)
  const titleLen = listing.title.length;
  if (titleLen > 0) {
    if (titleLen >= 70 && titleLen <= 140) {
      factors.titleQuality += 15;
    } else if (titleLen > 140) {
      factors.titleQuality += 5;
      feedback.title.push("Title is over 140 characters. Etsy only indexes the first 140.");
    } else {
      factors.titleQuality += 5;
      feedback.title.push("Title is too short. Use more keywords to fill up to 140 characters.");
    }

    // Check if pipes or commas are used
    if (listing.title.includes('|') || listing.title.includes(',')) {
      factors.titleQuality += 10;
    } else {
      feedback.title.push("Use commas or pipes | to separate keyword phrases for better readability.");
    }
  }

  // 2. Tag Optimization (25%)
  const tagCount = listing.tags.length;
  factors.tagOptimization = Math.min(25, (tagCount / 13) * 20);
  
  if (tagCount < 13) {
    feedback.tags.push(`You've used ${tagCount}/13 tags. Use all 13 to maximize reach.`);
  }

  let singleWordTags = 0;
  let longTags = 0;
  listing.tags.forEach(tag => {
    if (!tag.includes(' ')) singleWordTags++;
    if (tag.length > 20) longTags++;
  });

  if (singleWordTags > 0) {
    factors.tagOptimization -= singleWordTags;
    feedback.tags.push("Avoid single-word tags. Use multi-word phrases (e.g., 'digital planner' vs 'planner').");
  }

  // 3. Description Quality (15%)
  if (listing.description.length > 160) {
    factors.descriptionQuality += 10;
  } else {
    feedback.description.push("Description is very short. Hook the buyer in the first 160 characters.");
  }

  if (listing.description.includes('•') || listing.description.includes('- ') || listing.description.includes('1.')) {
    factors.descriptionQuality += 5;
  } else {
    feedback.description.push("Use bullet points to make your description easier to scan.");
  }

  // 4. Keyword Coverage (20%)
  // Simple check for now: do tags repeat title words? (Bad for Etsy SEO)
  let repeats = 0;
  const titleWords = listing.title.toLowerCase().split(/[ ,|]+/);
  listing.tags.forEach(tag => {
    const tagWords = tag.toLowerCase().split(' ');
    tagWords.forEach(word => {
      if (word.length > 3 && titleWords.includes(word)) repeats++;
    });
  });

  factors.keywordCoverage = Math.max(0, 20 - (repeats * 2));
  if (repeats > 5) {
    feedback.tags.push("Many tags repeat words from the title. Use tags to target *different* keyword phrases.");
  }

  // 5. Listing Completeness (15%)
  if (listing.targetAudience) factors.listingCompleteness += 5;
  if (listing.category) factors.listingCompleteness += 5;
  if (listing.price > 0) factors.listingCompleteness += 5;

  const total = factors.titleQuality + factors.tagOptimization + factors.descriptionQuality + factors.keywordCoverage + factors.listingCompleteness;

  return {
    total: Math.round(total),
    factors,
    feedback,
  };
}

export function generateTags(category: string, audience: string): string[] {
  // Simple heuristic-based tag generator
  const base = [
    category.toLowerCase(),
    `${category.toLowerCase()} template`,
    `digital ${category.toLowerCase()}`,
    `${audience.toLowerCase()} tool`,
    `${audience.toLowerCase()} gift`,
    "instant download",
    "google sheets",
    "excel template",
    "personal use",
    "spreadsheet",
    "tracker tool",
    "dashboard",
    "data organizer"
  ];
  return base.map(t => t.slice(0, 20)).slice(0, 13);
}

export function generateTitle(primary: string, secondary: string, audience: string): string[] {
  return [
    `${primary}, ${secondary} | Spreadsheet for ${audience} | Instant Download`,
    `Best ${primary} for ${audience} - ${secondary} Template - Google Sheets`,
    `${primary} Tool | ${secondary} Tracker | Professional ${audience} Spreadsheet`
  ].map(t => t.slice(0, 140));
}
