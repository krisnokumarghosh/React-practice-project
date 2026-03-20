import React from 'react';
import { Atom, DraftingCompass, FlaskConical } from 'lucide-react';
const Lists = ({student}) => {
    return (
        <div className='space-y-3 bg-green-700 p-5 rounded-lg'>
        <li className='flex items-center gap-2'>
        <Atom className='text-cyan-400'></Atom>
        <span className='text-[15px]'>Physics : {student.physics}</span>
       </li>
        <li className='flex items-center gap-2'>
        <FlaskConical className='text-purple-400'></FlaskConical>
        <span className='text-[15px]'>Chemistry : {student.chemistry}</span>
       </li>
        <li className='flex items-center gap-2'>
        <DraftingCompass className='text-amber-300'></DraftingCompass>
        <span className='text-[15px]'>Math : {student.math}</span>
       </li>
       <div className="mt-6">
      <button className="btn border-0 bg-[#66ff00]/95 text-black   btn-block">See Details</button>
      </div>
        </div>
    );
};

export default Lists;