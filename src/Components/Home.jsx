import React, { useEffect, useState } from 'react';
import Slider from './Slider';
import FeaturedGroups from './FeaturedGroups';

const Home = () => {

    const [groups, setGroups]= useState([])

    useEffect(()=>{
        fetch("http://localhost:3000/groups")
        .then(res=>res.json())
        .then(data=> setGroups(data))
    }, [])




    return (
        <div>
            <Slider></Slider>
            <FeaturedGroups groups={groups}></FeaturedGroups>
        </div>
    );
};

export default Home;