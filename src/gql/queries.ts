import { gql } from '@apollo/client';
import { BILLING_ACCOUNT_LOCAL_FIELDS, PRODUCT_LOCAL_FIELDS, USER_LOCAL_FIELDS } from './fragments';

export const GET_USERS = gql`
    ${USER_LOCAL_FIELDS}
    ${BILLING_ACCOUNT_LOCAL_FIELDS}
    ${PRODUCT_LOCAL_FIELDS}

    query GetUsers {
        getUsers {
            id
            name
            email
            ...UserLocalFields
            billingAccounts {
                id
                name
                ...BillingAccountLocalFields
                products {
                    id
                    name
                    price
                    ...ProductLocalFields
                }
            }
        }
    }
`;

export const GET_USER_BILLING_ACCOUNTS = gql`
    ${USER_LOCAL_FIELDS}
    ${BILLING_ACCOUNT_LOCAL_FIELDS}

    query GetUserById($userId: ID!) {
        getUser(id: $userId) {
            id
            billingAccounts {
                id
                name
                ...BillingAccountLocalFields
            }
            ...UserLocalFields
        }
    }
`;

export const GET_LOCAL_UI_STATE = gql`
    query GetUIState {
        uiState @client {
            isUserFormOpen
        }
    }
`;

export const GET_COUNTS_QUERY = gql`
    query GetCounts {
        counts {
            users
            billingAccounts
        }
    }
`;
