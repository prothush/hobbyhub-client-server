import React from 'react';
import { Link } from 'react-router';
import { Tooltip } from 'react-tooltip'


const FeaturedGroupCard = ({ group }) => {
  

  return (
    
    <div className="card bg-base-200 shadow-md hover:shadow-xl transition-all">
      <figure>
        <img
          src={group.photourl}
          alt={group.groupName}
          className="w-full h-48 object-cover"
        />
      </figure>
      <div className="card-body">
        <h3 className="card-title">{group.groupname}</h3>
        <p><span className="font-semibold">Category:</span> {group.category}</p>
        <p><span className="font-semibold">Location:</span> {group.location}</p>
        <p><span className="font-semibold">Start Date:</span> {new Date(group.date).toLocaleDateString()}</p>
        <div className="card-actions justify-end">
          <Link data-tooltip-id="my-tooltip" data-tooltip-content="Click here to more details!" data-tooltip-place="top" to={`/group/${group._id}`} className="btn btn-sm btn-primary">
          <Tooltip id="my-tooltip" /> 
            
            See More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedGroupCard;