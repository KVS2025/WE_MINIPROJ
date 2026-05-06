import { useEffect, useMemo, useRef, useState } from 'react';
import { createChart } from 'lightweight-charts';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const timeframes = ['1m', '5m', '15m', '1D', '1W', '1M'];

const ChartPanel = () => {
  const chartContainer = useRef(null);
  const chartInstance = useRef(null);
  const candleSeries = useRef(null);
  const { chart, activeSymbol, loadChart } = useAppContext();
  const [selected, setSelected] = useState('1D');

  const candleData = useMemo(
    () =>
      chart.map((point) => {
        const timeValue = point.time.includes(' ') ? point.time.replace(' ', 'T') : point.time;
        return {
          time: timeValue,
          open: point.open,
          high: point.high,
          low: point.low,
          close: point.close
        };
      }),
    [chart]
  );

  useEffect(() => {
    if (!chartContainer.current) return;
    chartInstance.current = createChart(chartContainer.current, {
      width: chartContainer.current.clientWidth,
      height: 420,
      layout: { background: { color: '#080b17' }, textColor: '#d9e1ff' },
      grid: { vertLines: { color: 'rgba(255,255,255,0.05)' }, horzLines: { color: 'rgba(255,255,255,0.05)' } },
      rightPriceScale: { borderColor: 'rgba(255,255,255,0.12)' },
      timeScale: { borderColor: 'rgba(255,255,255,0.12)' }
    });
    candleSeries.current = chartInstance.current.addCandlestickSeries({
      upColor: '#22d07f',
      downColor: '#ff5c8d',
      wickUpColor: '#7cff96',
      wickDownColor: '#ff7ba4',
      borderVisible: true,
      borderColor: '#222',
      wickColor: '#999'
    });

    const resizeObserver = new ResizeObserver(() => {
      if (chartContainer.current && chartInstance.current) {
        chartInstance.current.applyOptions({ width: chartContainer.current.clientWidth });
      }
    });
    resizeObserver.observe(chartContainer.current);
    return () => {
      resizeObserver.disconnect();
      chartInstance.current?.remove();
    };
  }, []);

  useEffect(() => {
    if (candleSeries.current && candleData.length) {
      candleSeries.current.setData(candleData);
    }
  }, [candleData]);

  const handleTimeframe = async (frame) => {
    setSelected(frame);
    await loadChart(activeSymbol, frame);
  };

  return (
    <motion.section className="panel chart-panel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <div className="panel-heading">
        <div>
          <h2>Market Pulse</h2>
          <p>Live candlestick and analytics for {activeSymbol}</p>
        </div>
        <div className="button-row">
          {timeframes.map((frame) => (
            <button key={frame} type="button" className={selected === frame ? 'active' : ''} onClick={() => handleTimeframe(frame)}>{frame}</button>
          ))}
        </div>
      </div>
      <div ref={chartContainer} className="chart-canvas" />
      <div className="chart-footer">
        <span>Drag / pinch to zoom</span>
        <span>Crosshair enabled</span>
      </div>
    </motion.section>
  );
};

export default ChartPanel;
