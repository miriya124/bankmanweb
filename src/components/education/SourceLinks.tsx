import { sourceById } from '@/content/sources';

export function SourceLinks({ ids }: { ids: string[] }) {
  return <p className="source-links muted" style={{ fontSize: '0.8rem', marginTop: '1rem' }}>
    Sources: {ids.map((id, index) => {
      const source = sourceById(id);
      return <span key={id}>{index > 0 && ' · '}<a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.publisher} — {source.title}<span className="sr-only"> (opens in a new tab)</span></a></span>;
    })}
  </p>;
}
