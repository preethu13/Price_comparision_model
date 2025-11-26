import React from 'react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { RegionalStats } from '../types';

interface RegionalChartProps {
  data: RegionalStats[];
}

export const RegionalChart: React.FC<RegionalChartProps> = ({ data }) => {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#f1f5f9" vertical={false} />
          <XAxis 
            dataKey="region" 
            scale="band" 
            tick={{ fontSize: 11, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          {/* Left Axis: Sales Volume */}
          <YAxis 
            yAxisId="left"
            orientation="left"
            tick={{ fontSize: 11, fill: '#6366f1' }}
            axisLine={false}
            tickLine={false}
            label={{ value: 'Units Sold', angle: -90, position: 'insideLeft', style: { fill: '#6366f1', fontSize: '10px' } }}
          />
          {/* Right Axis: Rating */}
          <YAxis 
            yAxisId="right"
            orientation="right"
            domain={[0, 5]}
            tick={{ fontSize: 11, fill: '#f59e0b' }}
            axisLine={false}
            tickLine={false}
            label={{ value: 'Rating', angle: 90, position: 'insideRight', style: { fill: '#f59e0b', fontSize: '10px' } }}
          />
          <Tooltip 
             contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
             cursor={{ fill: '#f8fafc' }}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          
          <Bar yAxisId="left" dataKey="salesVolume" name="Products Bought" barSize={30} fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Line yAxisId="right" type="monotone" dataKey="rating" name="Cust. Rating" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b', r: 4 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};