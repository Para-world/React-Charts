<!-- Explanation of Props:
Prop	     Description
dataKey	     Field used for pie slice size
nameKey	     Field used for labels
outerRadius  Controls the size of pie
label	     Adds text labels on slices
cx, cy	     Center x/y position of the chart


Convert to Doughnut Chart
To convert it into a Doughnut, use innerRadius:

<Pie
  data={data}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="50%"
  innerRadius={60}
  outerRadius={120}
  fill="#82ca9d"
  label
/>

Customize Colors & Style Each Slice:
{data.map((entry, index) => (
  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
))}
 -->

 import React from 'react';
import {
  PieChart, Pie, Tooltip, Cell, Legend, ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'HTML', value: 400 },
  { name: 'CSS', value: 300 },
  { name: 'JavaScript', value: 300 },
  { name: 'React', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

function App() {
  return (
    <div style={{ width: '90%', height: 400, margin: 'auto' }}>
      <h2 style={{ textAlign: 'center' }}>🍩 Doughnut Chart with Custom Colors</h2>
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
            innerRadius={60}
            outerRadius={120}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default App;

