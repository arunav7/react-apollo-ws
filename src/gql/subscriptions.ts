import { gql } from '@apollo/client';

export const COUNTS_UPDATED_SUBSCRIPTIONS = gql`
    subscription OnCountsUpdated {
        countsUpdated {
            users
            billingAccounts
        }
    }
`;
