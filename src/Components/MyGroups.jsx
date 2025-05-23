import React, { use, useState } from 'react';
import { AuthContext } from '../Contexts/AuthProvider';
import { Link, useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const MyGroups = () => {

    const groups = useLoaderData()
    const { user } = use(AuthContext)

    const [userGroups, setuserGroups] = useState(groups.filter(group => group.email == user.email))


    const handleDeleteGroup = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://b11a10-server-side-prothush.vercel.app/groups/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {

                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });

                            const remaining = userGroups.filter(group => group._id !== id)
                            setuserGroups(remaining)
                        }
                    })

            }
        });
    }

    return (
        <div className="overflow-x-auto w-11/12 mx-auto mt-10 h-[80vh]">
            <h1 className="text-xl md:text-3xl font-bold mb-6 text-center">My Groups</h1>
            <table className="table table-xs">
                <thead>
                    <tr>
                        <th>SL</th>
                        <th>Group Name</th>
                        <th>Category</th>
                        <th>Meeting Location</th>
                        <th>Max Members</th>
                        <th>Start Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        userGroups.map((group, index) => <tr key={group._id}>
                            <td>{index+1}</td>
                            <td>{group.groupname}</td>
                            <td>{group.category}</td>
                            <td>{group.location}</td>
                            <td>{group.maxnumber}</td>
                            <td>{group.date}</td>
                            <td className='flex gap-5'>
                                <Link to={`/updateGroup/${group._id}`}><button className='btn btn-xs lg:btn-md  btn-warning'>Update</button></Link>
                                <button onClick={() => handleDeleteGroup(group._id)} className='btn btn-xs lg:btn-md btn-error'>Delete</button>
                            </td>

                        </tr>
                        )
                    }


                </tbody>

            </table>
        </div>
    );
};

export default MyGroups;