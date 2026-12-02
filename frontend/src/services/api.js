async function readJSON(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  const type = response.headers.get('content-type') || '';
  if (!type.includes('application/json')) throw new Error('The chart backend is unavailable. Start the Express server and reload.');
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || 'Unable to load market data.');
  return data;
}
export const getDirectory = signal => readJSON('/api/myx/tickers', signal);
export const getChart = (ticker, timeframe, signal) => readJSON(`/api/myx/chart?${new URLSearchParams({ ticker, timeframe })}`, signal);

export const getQuotes = (symbols, signal) => readJSON(`/api/quotes?${new URLSearchParams({symbols:symbols.join(',')})}`,signal);

export const getMovers = signal => readJSON('/api/myx/movers',signal);
