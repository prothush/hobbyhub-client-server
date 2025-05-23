import React, { use, useEffect, useState } from 'react';
import Slider from './Slider';
import FeaturedGroups from './FeaturedGroups';
import HowItWorks from './HowItWorks';
import GetStarted from './GetStarted';
import { AuthContext } from '../Contexts/AuthProvider';

const Home = () => {
    const {theme}= use(AuthContext)

    const [groups, setGroups]= useState([])

    useEffect(()=>{
        fetch("https://b11a10-server-side-prothush.vercel.app/groups")
        .then(res=>res.json())
        .then(data=> setGroups(data))
    }, [])





    return (
        <div className="pb-10" data-theme={`${location.pathname ==="/" ? theme: "light"}`}>
            <Slider></Slider>
            <FeaturedGroups groups={groups}></FeaturedGroups>
            <HowItWorks></HowItWorks>
            <GetStarted></GetStarted>
        </div>
    );
};

export default Home;