import {memo} from 'react';
import { useEffect, useRef, useState } from 'react';
import { createChart, CandlestickSeries, HistogramSeries, ColorType } from 'lightweight-charts';
const number = value => Number.isFinite(value) ? value.toLocaleString('en-MY', { maximumFractionDigits: 4 }) : '—';
function StockChart({ bars, theme, quote, interval, onError }) {
  const host = useRef(null);
  const chart = useRef(null);
  const candles = useRef(null);
  const volume = useRef(null);
  const latest = useRef(null);
  const [liveBar,setLiveBar] = useState(null);
  const [hovered, setHovered] = useState(null);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const dark = theme === 'dark';
    let instance, observer;
    const onCrosshair = param => {
      const value = param.seriesData?.get(candles.current);
      setHovered(value && Number.isFinite(value.close) ? value : null);
    };
    try {
      instance = createChart(element, {
        width: Math.max(1, element.clientWidth), height: 440,
        layout: { background: { type: ColorType.Solid, color: dark ? '#111827' : '#ffffff' }, textColor: dark ? '#b6c5d1' : '#40534a', attributionLogo: true },
        grid: { vertLines: { color: dark ? '#1F2937' : '#edf1eb' }, horzLines: { color: dark ? '#1F2937' : '#edf1eb' } },
        rightPriceScale: { borderColor: dark ? '#334454' : '#d4ded1', scaleMargins: { top: 0.10, bottom: 0.28 } },
        timeScale: { borderColor: dark ? '#334454' : '#d4ded1', timeVisible: false, rightOffset: 3 },
        localization: { locale: 'en-MY' },
      });
      candles.current = instance.addSeries(CandlestickSeries, { upColor: '#10B981', downColor: '#F43F5E', wickUpColor: '#10B981', wickDownColor: '#F43F5E', borderVisible: false, priceFormat: { type: 'custom', minMove: 0.001, formatter: value => `RM ${value.toFixed(3)}` } });
      volume.current = instance.addSeries(HistogramSeries, { priceFormat: { type: 'volume' }, priceScaleId: 'volume', lastValueVisible: false, priceLineVisible: false });
      instance.priceScale('volume').applyOptions({ scaleMargins: { top: 0.80, bottom: 0 }, visible: false });
      instance.subscribeCrosshairMove(onCrosshair);
      observer = new ResizeObserver(entries => {
        const width = Math.floor(entries[0]?.contentRect.width || 0);
        if (width > 0) instance.applyOptions({ width });
      });
      observer.observe(element);
      chart.current = instance;
    } catch { onError('The chart could not be created. Try a current browser with canvas support.'); }
    return () => {
      observer?.disconnect();
      if (instance) { instance.unsubscribeCrosshairMove(onCrosshair); instance.remove(); }
      chart.current = null; candles.current = null; volume.current = null;
    };
  }, [theme, onError]);
  useEffect(() => {
    if (!chart.current || !candles.current || !volume.current) return;
    try {
      // Server guarantees unique ordered session timestamps; no data from the prior ticker survives.
      candles.current.setData(bars.map(({ time, open, high, low, close }) => ({ time, open, high, low, close })));
      volume.current.setData(bars.filter(bar => bar.volume !== null).map(bar => ({ time: bar.time, value: bar.volume, color: bar.close >= bar.open ? '#10B98170' : '#F43F5E70' })));
      if (bars.length) chart.current.timeScale().fitContent();
      latest.current = bars.at(-1) ? {...bars.at(-1)} : null;
      setLiveBar(null);
      setHovered(null);
    } catch { onError('Price history could not be rendered. The provider data may be invalid.'); }
  }, [bars, theme, quote, interval, onError]);
  useEffect(() => {
    if (!latest.current || !candles.current || !Number.isFinite(quote?.price) || quote.price <= 0 || !Number.isFinite(quote.updatedAt)) return;
    const previous = latest.current;
    const quoteDate = Math.floor((quote.updatedAt + 8*3600000)/86400000)*86400;
    // Weekly charts update the current weekly candle; simulation never invents a new trading session.
    const weekly = interval === '1wk';
    if (!quote.simulated && quoteDate < previous.time) return;
    const time = quote.simulated || weekly ? previous.time : Math.max(previous.time,quoteDate);
    const next = time === previous.time ? {...previous,high:Math.max(previous.high,quote.price),low:Math.min(previous.low,quote.price),close:quote.price} : {time,open:quote.price,high:quote.price,low:quote.price,close:quote.price};
    try {candles.current.update(next); if(!weekly && Number.isFinite(quote.volume) && quote.volume >= 0 && quoteDate === time) volume.current?.update({time,value:quote.volume,color:next.close>=next.open?'#10B98170':'#F43F5E70'}); latest.current=next;setLiveBar(next);} catch {onError('The latest quote could not be applied to the chart.');}
  },[quote,bars,theme,interval,onError]);
  const last = bars.length ? hovered || liveBar || bars.at(-1) : null;
  return <section className="chart-shell" aria-label="Candlestick and volume chart">
    <div className="chart-legend" aria-live="off">{last ? <><span>{new Date(last.time * 1000).toISOString().slice(0, 10)}</span><span>O {number(last.open)}</span><span>H {number(last.high)}</span><span>L {number(last.low)}</span><span>C {number(last.close)}</span></> : <span>No price data displayed</span>}</div>
    <div ref={host} className="chart-canvas" role="region" aria-label={bars.length ? `${bars.length} historical MYR price candles with trading volume underneath. A readable table follows.` : 'Empty chart. No historical prices loaded.'}/>
    <p className="muted">Candlesticks: MYR · Volume: shares, where reported · Dates: Bursa trading sessions. Drag to pan; scroll or pinch to zoom.</p>
    <details><summary>Read price history as a table (last 10 candles)</summary><div className="table-scroll"><table><caption>Historical OHLC and volume — MYR</caption><thead><tr>{['Session','Open','High','Low','Close','Volume'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead><tbody>{bars.slice(-10).map(bar => <tr key={bar.time}><th scope="row">{new Date(bar.time * 1000).toISOString().slice(0,10)}</th>{['open','high','low','close','volume'].map(key => <td key={key}>{number(bar[key])}</td>)}</tr>)}</tbody></table></div></details>
    <p className="attribution"><a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts™</a> · Copyright © 2025 TradingView, Inc. Charts render Yahoo data; the library does not supply market prices.</p>
  </section>;
}

export default memo(StockChart);
