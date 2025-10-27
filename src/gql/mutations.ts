import { gql } from '@apollo/client';
import { BILLING_ACCOUNT_LOCAL_FIELDS, PRODUCT_LOCAL_FIELDS, USER_LOCAL_FIELDS } from './fragments';

export const CREATE_USER = gql`
    ${USER_LOCAL_FIELDS}

    mutation CreateUser($input: UserInput!) {
        createUser(input: $input) {
            id
            name
            email
            ...UserLocalFields
        }
    }
`;

export const CREATE_PRODUCT = gql`
    ${PRODUCT_LOCAL_FIELDS}

    mutation CreateProduct($input: ProductInput!) {
        createProduct(input: $input) {
            id
            ...ProductLocalFields
        }
    }
`;

export const CREATE_BILLING_ACCOUNT = gql`
    ${BILLING_ACCOUNT_LOCAL_FIELDS}

    mutation CreateBillingAccount($input: BillingAccountInput!) {
        createBillingAccount(input: $input) {
            id
            ...BillingAccountLocalFields
        }
    }
`;

export const TOGGLE_LOCAL_USER_FORM_MUTATION = gql`
    mutation ToggleUserForm {
        toggleUserForm @client
    }
`;
