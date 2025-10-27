import React, { useState } from 'react';
import AddBillingAccountForm from './AddBillingAccountForm';
import AddProductForm from './AddProductForm';
import CreateUserForm from './CreateUserForm';
import {
    useGetUsersQuery,
    type BillingAccount,
    type GetUsersQuery,
    type Product,
    type User,
} from '../gql/generated/gqlHooks';
import { selectedUserIdVar } from '../gql/cache/reactiveVars';
import { useReactiveVar } from '@apollo/client';
import { useUserSelection } from '../hooks/useUserSelection';

const getuser = (users: GetUsersQuery['getUsers'], id: string) => {
    return users?.find((user) => user?.id === id);
};

const UserView: React.FC = () => {
    const { data, loading, error, refetch } = useGetUsersQuery();
    const [showCreateUser, setShowCreateUser] = useState(false);
    const selectedUserId = useReactiveVar(selectedUserIdVar);
    const { toggleUserSelection } = useUserSelection();

    const handleUserIdClick = (id: string) => {
        selectedUserIdVar(id);
        toggleUserSelection(id);
    };

    console.log({ selectedUserId, user: getuser(data?.getUsers, selectedUserId ?? '') });

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading users</p>;

    return (
        <>
            <div className='flex justify-end bg-gray-100'>
                <div className='pt-16 grid gap-6'>
                    {(data?.getUsers as User[])?.map((user: User) => {
                        return (
                            <div
                                key={user?.id}
                                className='bg-white p-4 rounded-lg shadow-md'
                            >
                                <h2
                                    className='text-xl font-bold cursor-pointer text-blue-600 hover:underline'
                                    onClick={() => handleUserIdClick(user?.id)}
                                >
                                    {user?.name}
                                </h2>
                                <p>{user?.email}</p>
                                {user?.isSelected && <p className='text-green-600'>✓ Selected</p>}

                                {(user?.billingAccounts as BillingAccount[])?.map(
                                    (acc: BillingAccount) => (
                                        <div
                                            key={acc?.id}
                                            className='mt-2 pl-4 border-l-4 border-blue-400'
                                        >
                                            <h3 className='font-medium text-lg'>
                                                Billing Account: {acc?.name}
                                            </h3>
                                            <ul className='list-disc list-inside text-sm'>
                                                {(acc?.products as Product[])?.map(
                                                    (prod: Product) => (
                                                        <li key={prod?.id}>
                                                            {prod?.name} - ${prod?.price}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )
                                )}

                                {selectedUserId === user.id && (
                                    <div className='mt-6 space-y-4'>
                                        <AddBillingAccountForm
                                            userId={user.id}
                                            onComplete={refetch}
                                        />
                                        <AddProductForm
                                            userId={user.id}
                                            onComplete={refetch}
                                        />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div>
                    <button
                        onClick={() => setShowCreateUser(!showCreateUser)}
                        className='bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700'
                    >
                        {showCreateUser ? 'Close' : 'Create User'}
                    </button>
                    {showCreateUser && (
                        <CreateUserForm
                            onClose={() => setShowCreateUser(false)}
                            onComplete={() => refetch()}
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default UserView;
