




🔹 <LineChart>
This is the main container for rendering line charts. You can replace it with BarChart, AreaChart, etc. for other types.

🔹 <Line type="monotone" dataKey="uv" stroke="#8884d8" />
type="monotone" ensures smooth curves.

dataKey="uv" connects to the uv field in your data.

stroke="#color" defines line color.

🔹 <XAxis dataKey="name" />
Displays the labels from the name field on X-axis.

🔹 <YAxis />
Automatically scales based on your data.

🔹 <Tooltip />
Adds hover effect to show data values.

🔹 <Legend />
Displays which color represents which data line.

🔹 <CartesianGrid />