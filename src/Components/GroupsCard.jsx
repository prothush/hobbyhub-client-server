import React from 'react';
import { Link } from 'react-router';
import { Tooltip } from 'react-tooltip'

const GroupsCard = ({group}) => {

    return (
        <div key={group.id} className="card bg-base-100 shadow-xl">
            <figure>
              <img src={group.photourl} className="w-full h-48 object-cover"/>
            </figure>
            <div className="card-body">
              <h2 className="card-title">{group.groupname}</h2>
              <p className="text-sm text-gray-600">{group.category}</p>
              <p className="text-sm">{group.description.slice(0, 100)}...</p>
              <div className="mt-2">
                <p><strong>Location:</strong> {group.location}</p>
                <p><strong>Members:</strong> {group.maxnumber}</p>
                <p><strong>Start Date:</strong> {group.date}</p>
              </div>
              <div className="card-actions justify-end mt-4">
                <Link data-tooltip-id="my-tooltip" data-tooltip-content="Click here to more details!" data-tooltip-place="top" to={`/group/${group._id}`} className="btn btn-primary">
                <Tooltip id="my-tooltip" />
                  See More
                </Link>
              </div>
            </div>
          </div>
    );
};

export default GroupsCard;