import React, { useEffect, useRef } from 'react';
import { Radar } from 'react-chartjs-2';

// Custom Radar wrapper to handle resize
const ResponsiveRadar: React.FC<any> = (props) => {
  const chartRef = useRef<any>(null);

  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        chartRef.current.resize();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <Radar ref={chartRef} {...props} />;
};