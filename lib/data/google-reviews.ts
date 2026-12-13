type GoogleReview = {
  name: string;
  rating: number;
  originalText?: { text: string };
  relativePublishTimeDescription?: string;
  googleMapsUri: string;
  authorAttribution: {
    displayName: string;
    uri?: string;
    photoUri?: string;
  };
};

type GooglePlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  reviews?: GoogleReview[];
  googleMapsLinks?: {
    reviewsUri?: string;
    writeAReviewUri?: string;
  };
};

export async function getGoogleReviews(): Promise<GooglePlaceDetails | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACES_PLACE_ID?.trim();

  if (!apiKey || !placeId) return null;

  const url = new URL(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`);
  url.searchParams.set("languageCode", "sk");

  try {
    const response = await fetch(url, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsLinks",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });

    if (!response.ok) {
      console.warn("Google Places review request failed", response.status);
      return null;
    }

    return await response.json() as GooglePlaceDetails;
  } catch {
    console.warn("Google Places reviews are unavailable");
    return null;
  }
}
