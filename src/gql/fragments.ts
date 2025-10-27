import { gql } from '@apollo/client';

export const USER_LOCAL_FIELDS = gql`
    fragment UserLocalFields on User {
        isSelected @client
    }
`;

export const BILLING_ACCOUNT_LOCAL_FIELDS = gql`
    fragment BillingAccountLocalFields on BillingAccount {
        isExpanded @client
    }
`;

export const PRODUCT_LOCAL_FIELDS = gql`
    fragment ProductLocalFields on Product {
        isSelected @client
    }
`;
