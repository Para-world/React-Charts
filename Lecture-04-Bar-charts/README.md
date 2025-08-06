 Grouped Bar Chart (Side-by-Side)
The chart above already shows grouped bars when you use multiple <Bar /> components with different dataKeys.


You can customize spacing like this:
<Bar dataKey="uv" fill="#8884d8" barSize={30} />
<Bar dataKey="pv" fill="#82ca9d" barSize={30} />

 Stacked Bar Chart
Just add stackId="a" to each <Bar /> with the same value:
<Bar dataKey="uv" stackId="a" fill="#8884d8" />
<Bar dataKey="pv" stackId="a" fill="#82ca9d" />

Horizontal Bar Chart
Switch to layout="vertical":
<BarChart layout="vertical" data={data}>
  <XAxis type="number" />
  <YAxis dataKey="name" type="category" />


Custom Styling of Bars
You can make your bar chart more attractive by:

radius: rounded corners

barSize: custom width

label: show data values above bars


<Bar dataKey="uv" fill="#ff7300" radius={[10, 10, 0, 0]} />


Feature	What to Use
Side-by-side bars	Two <Bar /> without stackId
Stacked bars	    Two <Bar /> with same stackId
Horizontal bars	    <BarChart layout="vertical" />
Rounded bars	    radius={[10, 10, 0, 0]}
Labels on bars	    label={{ position: 'top' }}