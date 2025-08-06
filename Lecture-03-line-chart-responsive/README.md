Let’s reuse our base chart first:
<LineChart width={600} height={300} data={data}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line type="monotone" dataKey="uv" stroke="#8884d8" />
  <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
</LineChart>

 2. Style Lines & Dots
 <Line
  type="monotone"
  dataKey="uv"
  stroke="#ff7300"
  strokeWidth={3}
  dot={{ r: 6, stroke: '#ff7300', strokeWidth: 2, fill: '#fff' }}
  activeDot={{ r: 8 }}
/>

Prop	    Description
stroke	    Line color
strokeWidth	Line thickness
dot     	Customize point dot
activeDot	Dot when hovered
type	   "monotone", "linear", "step", etc.

 3. Make Chart Responsive:
 import { ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={400}>
  <LineChart data={data}>
    ...
  </LineChart>
</ResponsiveContainer>
 4. Add Custom Tooltip:
 <Tooltip
  contentStyle={{ backgroundColor: '#222', color: '#fff', borderRadius: '10px' }}
  labelStyle={{ fontWeight: 'bold' }}
/>



