import React, { useEffect, useState } from 'react';
import Slider from './Slider';
import FeaturedGroups from './FeaturedGroups';
import HowItWorks from './HowItWorks';
import GetStarted from './GetStarted';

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
            <HowItWorks></HowItWorks>
            <GetStarted></GetStarted>
        </div>
    );
};

export default Home;