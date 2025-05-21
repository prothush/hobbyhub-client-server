import React, { useEffect, useState } from 'react';
import GroupsCard from './GroupsCard';
import { useLoaderData } from 'react-router';

const AllGroups = () => {

    const groups= useLoaderData()

  return (
    <div className="w-11/12 mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6 text-center">All Groups</h1>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(group => <GroupsCard key={group._id} group={group}></GroupsCard>)}
      </div>
    </div>
  );
};

export default AllGroups;