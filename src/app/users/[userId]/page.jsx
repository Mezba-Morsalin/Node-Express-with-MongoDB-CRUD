import { singleUser } from '@/app/lib/data';
import React from 'react';

const SingleUserPage = async ({params}) => {
    const {userId} = await params;
    const user = await singleUser(userId);
    return (
        <div>
            <h2>{user.name}</h2>
        </div>
    );
};

export default SingleUserPage;