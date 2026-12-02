'use client';
import { useEffect, useRef, useState } from 'react';
import { findInstrument } from '@/config/symbols';

export function BursaChartModule({ symbol = 'MYX:MAYBANK', theme = 'dark', showSearch = true, persona = '' }: { symbol?: string; theme?: 'light' | 'dark'; showSearch?: boolean; persona?: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(1380);
  const ticker = findInstrument(symbol)?.apiTicker || '1155.KL';
  const base = process.env.NODE_ENV === 'development' ? 'http://127.0.0.1:5173/myx-chart/' : '/myx-chart/';
  const src = `${base}?${new URLSearchParams({ ticker, theme, embedded: '1', search: showSearch ? '1' : '0', ...(persona ? {persona} : {}) })}`;
  useEffect(() => {
    const expected = new URL(src, window.location.href).origin;
    const receive = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.origin !== expected || event.data?.type !== 'MYX_CHART_HEIGHT') return;
      const next = event.data.height;
      if (typeof next === 'number' && Number.isFinite(next)) setHeight(Math.max(750, Math.min(2600, Math.ceil(next) + 4)));
    };
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [src]);
  return <section id="bursa-market" aria-label="Bursa Malaysia stock chart module" style={{ minWidth: 0, width: '100%', scrollMarginTop: 95 }}>
    <iframe ref={frame} src={src} title="Quants Bursa Malaysia trading terminal" style={{ width: '100%', height, display: 'block', border: '0', borderRadius: 0 }} />
  </section>;
}
