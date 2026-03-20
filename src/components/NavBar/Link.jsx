import React from 'react';


const Link = ({route}) => {
    return (
        <li className='hover:bg-[#66ff00] rounded-md hover:text-black'>
            <a href={route.path}>{route.name}</a>
        </li>
    );
};

export default Link;