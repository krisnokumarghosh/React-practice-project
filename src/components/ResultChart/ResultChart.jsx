import React from 'react';

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const ResultChart = ({StudentData}) => {
    return (
        <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
       <LineChart  data={StudentData} >
         {/* <CartesianGrid stroke="#aaa" strokeDasharray="5 5" /> */}
        <XAxis dataKey="name"></XAxis>
        <YAxis></YAxis>
       <Line type="monotone" dataKey="math" stroke='yellow' name='Math'></Line>
       <Line type="monotone" dataKey="physics" stroke='cyan' name='Physics'></Line>
       <Line type="monotone" dataKey="chemistry" stroke='purple' name='Chemistry'></Line>
       <Tooltip></Tooltip>
       </LineChart>
        </ResponsiveContainer>
        </div>
    );
};

export default ResultChart;