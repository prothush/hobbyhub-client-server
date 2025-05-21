import React from 'react';
import { useLoaderData } from 'react-router';

const GroupDetails = () => {

    const group= useLoaderData()
    


    return (
        <div className="p-6 max-w-3xl mx-auto">
            <img src={group.photourl} alt="Group" className="w-full h-64 object-cover rounded-lg mb-4" />
            <h1 className="text-4xl font-bold">{group.groupname}</h1>
            <p className="text-gray-600">{group.category}</p>
            <p className="mt-4">{group.description}</p>
            <p><strong>Location:</strong> {group.location}</p>
            <p><strong>Max Members:</strong> {group.maxnumber}</p>
            <p><strong>Start Date:</strong> {group.date}</p>
            <p><strong>Created by:</strong> {group.name} ({group.email})</p>
            <button className="btn btn-success mt-6">Join Group</button>
        </div>
    );
};

export default GroupDetails;