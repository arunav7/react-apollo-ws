import React from 'react';
import { useGetCountsQuery, useOnCountsUpdatedSubscription } from '../gql/generated/gqlHooks';

const CountsBanner: React.FC = () => {
    const { data: initial } = useGetCountsQuery();
    const { data: live } = useOnCountsUpdatedSubscription();

    console.log({ live, initial });

    const users = live?.countsUpdated?.users ?? initial?.counts?.users ?? 0;
    const bas = live?.countsUpdated?.billingAccounts ?? initial?.counts?.billingAccounts ?? 0;

    return (
        <div>
            <span className='font-semibold'>Live:</span>{' '}
            <span className='ml-2'>Users: {users}</span>{' '}
            <span className='ml-4'>Billing Accounts: {bas}</span>
        </div>
    );
};

export default CountsBanner;
