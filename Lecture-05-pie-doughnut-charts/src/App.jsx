import React from 'react';
import {
  PieChart, Pie, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'HTML', value: 400 },
  { name: 'CSS', value: 300 },
  { name: 'JavaScript', value: 300 },
  { name: 'React', value: 200 },
];

function App() {
  return (
    <div style={{ width: '90%', height: 400, margin: 'auto' }}>
      <h2 style={{ textAlign: 'center' }}>📊 Pie Chart</h2>
      <ResponsiveContainer>
        <PieChart>
          <Tooltip />
          <Legend />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            fill="#8884d8"
            label
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default App;
