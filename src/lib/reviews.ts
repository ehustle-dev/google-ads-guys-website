import type { Review } from "@/components/ReviewCard";

export const placeholderReviews: Array<Review & { category: string }> = [
  {
    name: "Daniel Nguyen",
    business: "Northside Electrical",
    industry: "Trades",
    category: "Tradies",
    rating: 5,
    quote:
      "We finally stopped paying for junk clicks. Reporting is simple and the account feels organised.",
  },
  {
    name: "Priya Shah",
    business: "Clearline Bookkeeping",
    industry: "Professional services",
    category: "Professional Services",
    rating: 5,
    quote:
      "Straight talk, quick fixes, and weekly tweaks that actually move the needle on qualified leads.",
  },
  {
    name: "Marcus O’Connor",
    business: "RapidFit Plumbing",
    industry: "Local services",
    category: "Local Services",
    rating: 5,
    quote:
      "We wanted calls, not dashboards. The search terms cleanup alone saved us a chunk each month.",
  },
  {
    name: "Elena Rossi",
    business: "Rossi Dental Care",
    industry: "Local services",
    category: "Local Services",
    rating: 4,
    quote:
      "Clear structure, better tracking, and fewer ‘near me’ time-wasters. Good value for a small practice.",
  },
  {
    name: "Chris Patel",
    business: "UrbanEdge Homewares",
    industry: "Ecommerce",
    category: "Ecommerce",
    rating: 4,
    quote:
      "We sell online and locally. They tightened the shopping campaigns and made the data believable again.",
  },
  {
    name: "Amelia Hart",
    business: "Hart Legal",
    industry: "Professional services",
    category: "Professional Services",
    rating: 5,
    quote:
      "No fluff. They focused on intent, cleaned negatives, and made the weekly update easy to understand.",
  },
  {
    name: "Jay Collins",
    business: "Collins HVAC",
    industry: "Trades",
    category: "Tradies",
    rating: 5,
    quote:
      "Feels like having someone competent in the account every week — without the agency price tag.",
  },
  {
    name: "Sofia Martins",
    business: "Martins Boutique",
    industry: "Ecommerce",
    category: "Ecommerce",
    rating: 4,
    quote:
      "Creative direction on offers helped, but the biggest win was cleaner audiences and less waste.",
  },
];
