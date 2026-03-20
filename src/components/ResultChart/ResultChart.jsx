import React from 'react';

import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

const ResultChart = ({StudentData}) => {
    return (
       <LineChart 
        width={500} height={400} data={StudentData}
       >
         {/* <CartesianGrid stroke="#aaa" strokeDasharray="5 5" /> */}
        <XAxis dataKey="name"></XAxis>
        <YAxis></YAxis>
       <Line type="monotone" dataKey="math" stroke='yellow' name='Math'></Line>
       <Line type="monotone" dataKey="physics" stroke='cyan' name='Physics'></Line>
       <Line type="monotone" dataKey="chemistry" stroke='purple' name='Chemistry'></Line>
       <Tooltip></Tooltip>
       </LineChart>
    );
};

export default ResultChart;