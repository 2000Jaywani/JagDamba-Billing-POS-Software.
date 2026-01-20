import React from 'react';
import { PieChart, Pie, Cell, Tooltip as PieTooltip, Legend as PieLegend } from 'recharts';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as BarTooltip,
  Legend as BarLegend,
  ResponsiveContainer
} from 'recharts';

function Dashboard() {
  const pieData = [
    { name: 'Non-Veg', value: 500 },
    { name: 'Veg', value: 350 },
    { name: 'Breakfast', value: 100 },
    { name: 'Statrers', value: 120 },
    { name: 'Coldrinks', value: 110 },
    { name: 'Soups', value: 80 },
    { name: 'Cake', value: 110 },
    { name: 'South Dishes', value: 300 },
 

];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042','pink','voilet'];

  const barData = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3300 },
    { name: 'Mar', sales: 5500 },
    { name: 'Apr', sales: 4000 },
    { name: 'May', sales: 6000 },

    
    { name: 'June', sales: 4100 },
    { name: 'July', sales: 6500 },

    
    { name: 'Aug', sales: 4600 },
    { name: 'Sept', sales: 3400 },
    { name: 'Oct', sales: 4700 },
    { name: 'Nov', sales: 6500 },
    { name: 'Dec', sales: 8100 },
   ];

  return (
    <div>
      {/* <h2 style={{ textAlign: 'center' }}>Dashboard</h2> */}
      <br />
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap',paddingLeft:'40px' }}>
        <div>
          <h3 style={{ textAlign: 'center' }}>All Categories Usage</h3>
          <PieChart width={500} height={550}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <PieTooltip />
            <PieLegend />
          </PieChart>
        </div>

        <div style={{ width: '50%' }}>
          <h3 style={{ textAlign: 'center' }}>Monthly Bill Sales 25</h3>
          <ResponsiveContainer width="100%" height={500}>
            <BarChart
              data={barData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <BarTooltip />
              <BarLegend />
              <Bar dataKey="sales" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
