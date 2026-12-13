import Link from "next/link";
import { getGoogleReviews } from "@/lib/data/google-reviews";

const googleReviewsLink =
  "https://www.google.com/search?q=Plaveck%C3%A1+%C5%A1kola+Feddy+Recenzie&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c3IqPnq6eZFWBF_wxtwW0TKqFwh5ukJWEFJMsBsClZ_0fdQibKFhO7d-0bGmJlyYci7Zq7D2KP9fIc28XSA2w7gWMIazuYXSPESJGFi9H1XMg0xA-g%3D%3D&hl=sk";

export default async function ParentReviews() {
  const place = await getGoogleReviews();
  const reviews = place?.reviews?.filter(
    (review) => review.googleMapsUri && review.authorAttribution?.displayName,
  ) ?? [];
  const reviewsUrl = place?.googleMapsLinks?.reviewsUri ||
    process.env.FEDDY_GOOGLE_REVIEWS_URL?.trim() || googleReviewsLink;
  const writeReviewUrl = place?.googleMapsLinks?.writeAReviewUri ||
    process.env.FEDDY_GOOGLE_WRITE_REVIEW_URL?.trim();
  const numberFormat = new Intl.NumberFormat("sk-SK");

  return (
    <section aria-labelledby="skusenosti-rodicov" className="px-6 pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-sky-100 bg-[#eefaff] px-6 py-9 sm:px-10 sm:py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="skusenosti-rodicov" className="text-3xl font-bold tracking-tight text-[#071b55] sm:text-4xl">
              Skúsenosti rodičov
            </h2>
            <p className="mt-3 max-w-lg leading-7 text-slate-700">
              Zaujíma vás, ako sa deťom pláva vo FEDDY? Pozrite si hodnotenia
              rodičov alebo sa s nami podeľte o svoju skúsenosť.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={reviewsUrl}
              className="inline-flex items-center gap-2 rounded-full bg-[#071b55] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#071b55]"
            >
              Prečítať recenzie na Googli
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              href={writeReviewUrl || "/kontakt"}
              className="inline-flex items-center rounded-full border border-sky-200 bg-white px-5 py-3 text-sm font-bold text-[#071b55] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#071b55]"
            >
              {writeReviewUrl ? "Napísať recenziu" : "Napísať nám spätnú väzbu"}
            </Link>
          </div>
        </div>

        {reviews.length > 0 && (
          <div className="mt-8 border-t border-sky-200 pt-5">
            <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-slate-700">
              <span translate="no" className="whitespace-nowrap text-[#5e5e5e]">Google Maps</span>
              {place?.rating !== undefined && place.userRatingCount !== undefined && (
                <span className="font-semibold">
                  {numberFormat.format(place.rating)} / 5 · Počet hodnotení {numberFormat.format(place.userRatingCount)}
                </span>
              )}
              <span className="sm:ml-auto">Výber recenzií od Googlu podľa relevancie</span>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {reviews.map(({ name, rating, originalText, relativePublishTimeDescription, googleMapsUri, authorAttribution }) => (
                <li key={name} className="flex flex-col gap-4 rounded-2xl border border-sky-100 bg-white p-5">
                  <div className="flex items-center gap-3">
                    {authorAttribution.photoUri && (
                      // Use the Google-hosted attribution photo directly to avoid storing a copy.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={authorAttribution.photoUri} alt="" width={36} height={36} loading="lazy" referrerPolicy="no-referrer" className="rounded-full" />
                    )}
                    <div className="min-w-0 text-sm">
                      {authorAttribution.uri ? (
                        <a href={authorAttribution.uri} className="break-words font-bold text-[#071b55] underline underline-offset-4">{authorAttribution.displayName}</a>
                      ) : (
                        <span className="break-words font-bold text-[#071b55]">{authorAttribution.displayName}</span>
                      )}
                      {relativePublishTimeDescription && <p className="mt-0.5 text-slate-600">{relativePublishTimeDescription}</p>}
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-[#071b55]">Hodnotenie {numberFormat.format(rating)} / 5</p>
                  {originalText?.text && (
                    <blockquote className="whitespace-pre-line break-words leading-7 text-slate-700">
                      {originalText.text}
                    </blockquote>
                  )}
                  <a href={googleMapsUri} className="mt-auto w-fit text-sm font-semibold text-sky-800 underline underline-offset-4">
                    Zobraziť recenziu v Google Mapách
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
