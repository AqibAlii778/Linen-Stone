import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BUSINESS } from '../data/restaurant';

export function LocationPage() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
    | string
    | undefined;
  const encodedQuery = encodeURIComponent(BUSINESS.mapQuery);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
  const embedUrl = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey)}&q=${encodedQuery}&zoom=13`
    : null;

  return (
    <div className="bg-[#141412] py-16 sm:py-20 animate-fade-in">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[#2a2822] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D4A548]">
              Visit Us
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium text-[#F5EFE6] sm:text-5xl lg:text-6xl">
              Location &amp; Hours
            </h1>
            <p className="mt-3 max-w-xl text-base text-[#C2B8A8]">
              Join us in {BUSINESS.address} for lunch, evening plates, or quick
              takeaway pickup daily.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start rounded-sm bg-[#D4A548] px-6 py-3 text-sm font-semibold text-[#141412] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E0B866] md:self-auto"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Embedded Google Map */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-sm border border-[#2a2822] bg-[#1b1a17]">
              {embedUrl ? (
                <iframe
                  title={`${BUSINESS.name} location map in ${BUSINESS.address}`}
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-[420px] w-full border-0 sm:h-[480px]"
                />
              ) : (
                <div className="flex h-[420px] flex-col items-center justify-center px-6 text-center sm:h-[480px]">
                  <MapPin
                    className="h-9 w-9 text-[#D4A548]"
                    aria-hidden="true"
                  />
                  <h2 className="mt-4 font-serif text-3xl text-[#F5EFE6]">
                    {BUSINESS.name} · {BUSINESS.address}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[#C2B8A8]">
                    Interactive map preview is unavailable right now. Open
                    Google Maps directly for turn-by-turn directions.
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#D4A548] px-5 py-2 text-sm font-semibold text-[#D4A548] transition-colors hover:bg-[#D4A548] hover:text-[#141412]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Address & Opening Hours Sidebar */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-4">
            <div className="space-y-6 rounded-sm border border-[#2a2822] bg-[#1b1a17] p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#D4A548]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-xs font-semibold tracking-wider text-[#D4A548]">
                    Address
                  </h2>
                  <p className="mt-2 font-serif text-2xl text-[#F5EFE6]">
                    {BUSINESS.address}
                  </p>
                  <p className="mt-1 text-sm text-[#C2B8A8]">
                    {BUSINESS.addressDetail}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#2a2822] pt-6">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-[#D4A548]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-sans text-xs font-semibold tracking-wider text-[#D4A548]">
                      Opening Hours
                    </h2>
                    <p className="mt-2 text-base font-medium text-[#F5EFE6]">
                      {BUSINESS.openingHours.days}
                    </p>
                    <p className="mt-0.5 text-sm tabular-nums text-[#C2B8A8]">
                      {BUSINESS.openingHours.hours}
                    </p>
                    <p className="mt-2 text-xs text-[#9c9282]">
                      {BUSINESS.openingHours.lastOrder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#2a2822] pt-6">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm border border-[#D4A548]/80 px-4 py-2 text-sm font-semibold text-[#F5EFE6] transition-colors hover:bg-[#D4A548] hover:text-[#141412]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              {BUSINESS.locationNotes.map((note) => (
                <div
                  key={note.title}
                  className="border-t border-[#2a2822] pt-4"
                >
                  <h3 className="font-serif text-xl font-medium text-[#F5EFE6]">
                    {note.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#C2B8A8]">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
