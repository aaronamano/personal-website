import { workshops } from '../data/workshops';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export default function Workshops() {
  return (
    <section aria-label="Workshops">
      <p className="text-normal mb-3">
        If the previews are unavailable, open the PDFs with the titles in blue.
      </p>

      {workshops.length === 0 ? (
        <p className="text-secondary">Workshop details coming soon.</p>
      ) : (
        <div className="space-y-8">
          {[...workshops].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).map((workshop) => (
            <article key={`${workshop.date}-${workshop.url}`}>
              {workshop.date ? (
                <time dateTime={workshop.date} className="text-sm text-tertiary">
                  {dateFormatter.format(new Date(`${workshop.date}T00:00:00Z`))}
                </time>
              ) : (
                <span className="text-sm text-tertiary">Date to be announced</span>
              )}
              <h3 className="mt-1 text-lg font-medium text-primary">
                <a href={workshop.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline underline-offset-4">
                  {workshop.title}
                </a>
              </h3>
              <p className="mt-2 mb-4 text-sm text-secondary leading-relaxed">
                {workshop.description}
              </p>
              <iframe
                src={workshop.url}
                title={`${workshop.title} — PDF preview`}
                loading="lazy"
                className="block w-full max-w-xl aspect-video border-0"
              />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
