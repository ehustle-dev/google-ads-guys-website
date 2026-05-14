import type { Metadata } from "next";
import { MetaAdsClient } from "./MetaAdsClient";

export const metadata: Metadata = {
  title: "Meta Ads Management",
  description:
    "Practical Facebook and Instagram ads management for small businesses: clearer offers, stronger creative testing, cleaner targeting, and better lead follow-up.",
};

export default function MetaAdsPage() {
  return <MetaAdsClient />;
}
