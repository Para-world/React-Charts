import React from 'react';
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend
} from 'recharts';

const data = [
  { name: 'Jan', uv: 400, pv: 240 },
  { name: 'Feb', uv: 300, pv: 139 },
  { name: 'Mar', uv: 200, pv: 980 },
  { name: 'Apr', uv: 278, pv: 390 },
];

function App() {
  return (
    <div style={{ padding: '40px' }}>
      <h2>LineChart - Multiple Lines</h2>
      <LineChart
        width={600}
        height={300}
        data={data}
        margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
      >
        {/* Grid */}
        <CartesianGrid strokeDasharray="3 3" />

        {/* X Axis with dataKey for x-values */}
        <XAxis dataKey="name" />

        {/* Y Axis (auto scales) */}
        <YAxis />

        {/* Tooltip on hover */}
        <Tooltip />

        {/* Chart Legends */}
        <Legend />

        {/* 1st Line */}
        <Line type="monotone" dataKey="uv" stroke="#8884d8" strokeWidth={2} />

        {/* 2nd Line */}
        <Line type="monotone" dataKey="pv" stroke="#82ca9d" strokeWidth={2} />
      </LineChart>
    </div>
  );
}

export default App;
