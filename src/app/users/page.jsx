import React from 'react';
import Users from '../components/Users';
import { getUsers } from '../lib/data';
import { createUser, deleteUser } from '../lib/action';
import AddUser from '../components/AddUser';

const UsersPage = async () => {
    const users = await getUsers();
    return (
        <div className='w-11/12 mx-auto'>
            <h2 className='text-4xl font-bold'>Users {users.length}</h2>
            <Users users ={users} deleteUserAction = {deleteUser}></Users>
            <AddUser createUserAction = {createUser}></AddUser>
        </div>
    );
};

export default UsersPage;