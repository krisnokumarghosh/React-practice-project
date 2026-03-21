import React, { use } from 'react';
import Cards from '../Cards/Cards';

import ResultChart from '../ResultChart/ResultChart';

const StudentsOption = ({marksPromise}) => {

    const marksDataRes = use(marksPromise);
    const marksData = marksDataRes.data;
    
    const StudentData = marksData.map(data => {
        const student = {
            id: data.id ,
            name: data.name ,
            physics: data.marks.physics,
            math: data.marks.math,
            chemistry: data.marks.chemistry
        }
        
        return student
    })
    
    // console.log(StudentData);

    return (
        <div className='container mx-auto mt-15 '>
            <h1 className='text-3xl  font-bold md:mb-10 sm:text-center md:text-left '>Students Result</h1>
            <div className='mx-auto grid md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-5'>
                {
                    StudentData.map(student => <Cards key={student.id} student={student}></Cards>)
                }
            </div>

            <div>
                <h1 className=' mt-10 mb-10 text-3xl  font-bold'>Result Analysis</h1>
                <div className='grid justify-items-center '>
                    {
                        <ResultChart StudentData={StudentData}></ResultChart>
                    }
                </div>
            </div>
        </div>
    );
};

export default StudentsOption;