
import React from 'react';
import Lists from './Lists';

const Cards = ({student}) => {
    console.log(student);
    
    return (
        <div className="card sm:w-75 md:w-96 bg-green-900 shadow-sm">
  <div className="card-body">
    <div className="flex justify-between">
      <h2 className="text-3xl font-bold">{student.name}</h2>
    </div>
    <ul className="mt-6 flex flex-col gap-2 text-xs">
      {
        <Lists student={student}></Lists>
      }
     
    </ul>
  </div>
</div>
    );
};

export default Cards;