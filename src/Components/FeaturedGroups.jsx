import React from 'react';
import FeaturedGroupCard from './FeaturedGroupCard';


const FeaturedGroups = ({groups}) => {

    const today= new Date().toISOString().slice(0, 10)
    const ongoingGroups= groups.filter(group=> group.date >= today).slice(0,6)

    

    
    return (
         <div className="py-10 bg-base-100 mt-10">
      <div className="w-11/12 mx-auto px-4">
        <h2 className="text-lg md:text-4xl font-bold text-center mb-8">
          Featured Hobby Groups
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    ongoingGroups.map(group=><FeaturedGroupCard key={group._id} group={group}></FeaturedGroupCard>)
                }
            
          

        </div>
      </div>
    </div>
    );
};

export default FeaturedGroups;