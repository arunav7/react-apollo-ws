/* eslint-disable */
import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A custom scalar that accepts only string or integer values. */
  StrNum: { input: any; output: any; }
};

export type BillingAccount = {
  __typename?: 'BillingAccount';
  id: Scalars['ID']['output'];
  isExpanded: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  products?: Maybe<Array<Maybe<Product>>>;
};

export type BillingAccountInput = {
  name: Scalars['String']['input'];
  userId: Scalars['ID']['input'];
};

export type Counts = {
  __typename?: 'Counts';
  billingAccounts: Scalars['Int']['output'];
  users: Scalars['Int']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createBillingAccount?: Maybe<BillingAccount>;
  createProduct?: Maybe<Product>;
  createUser?: Maybe<User>;
  toggleUserForm: Scalars['Boolean']['output'];
};


export type MutationCreateBillingAccountArgs = {
  input: BillingAccountInput;
};


export type MutationCreateProductArgs = {
  input: ProductInput;
};


export type MutationCreateUserArgs = {
  input: UserInput;
};

export type Product = {
  __typename?: 'Product';
  id: Scalars['ID']['output'];
  isSelected: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  price: Scalars['Float']['output'];
};

export type ProductInput = {
  billingAccountId: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  price: Scalars['Float']['input'];
};

export type Query = {
  __typename?: 'Query';
  counts: Counts;
  getBillingAccount?: Maybe<BillingAccount>;
  getBillingAccounts?: Maybe<Array<Maybe<BillingAccount>>>;
  getProduct?: Maybe<Product>;
  getProducts?: Maybe<Array<Maybe<Product>>>;
  getUser?: Maybe<User>;
  getUsers?: Maybe<Array<Maybe<User>>>;
  uiState: UiState;
};


export type QueryGetBillingAccountArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetBillingAccountsArgs = {
  userId: Scalars['ID']['input'];
};


export type QueryGetProductArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetProductsArgs = {
  accountId: Scalars['ID']['input'];
};


export type QueryGetUserArgs = {
  id: Scalars['ID']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  countsUpdated: Counts;
};

export type UiState = {
  __typename?: 'UIState';
  isUserFormOpen: Scalars['Boolean']['output'];
};

export type User = {
  __typename?: 'User';
  billingAccounts?: Maybe<Array<Maybe<BillingAccount>>>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isSelected: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
};

export type UserInput = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export type UserLocalFieldsFragment = { __typename?: 'User', isSelected: boolean };

export type BillingAccountLocalFieldsFragment = { __typename?: 'BillingAccount', isExpanded: boolean };

export type ProductLocalFieldsFragment = { __typename?: 'Product', isSelected: boolean };

export type GetUsersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUsersQuery = { __typename?: 'Query', getUsers?: Array<{ __typename?: 'User', id: string, name: string, email: string, isSelected: boolean, billingAccounts?: Array<{ __typename?: 'BillingAccount', id: string, name: string, isExpanded: boolean, products?: Array<{ __typename?: 'Product', id: string, name: string, price: number, isSelected: boolean } | null> | null } | null> | null } | null> | null };

export type GetUserByIdQueryVariables = Exact<{
  userId: Scalars['ID']['input'];
}>;


export type GetUserByIdQuery = { __typename?: 'Query', getUser?: { __typename?: 'User', id: string, isSelected: boolean, billingAccounts?: Array<{ __typename?: 'BillingAccount', id: string, name: string, isExpanded: boolean } | null> | null } | null };

export type GetUiStateQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUiStateQuery = { __typename?: 'Query', uiState: { __typename?: 'UIState', isUserFormOpen: boolean } };

export type GetCountsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCountsQuery = { __typename?: 'Query', counts: { __typename?: 'Counts', users: number, billingAccounts: number } };

export type OnCountsUpdatedSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type OnCountsUpdatedSubscription = { __typename?: 'Subscription', countsUpdated: { __typename?: 'Counts', users: number, billingAccounts: number } };

export const UserLocalFieldsFragmentDoc = gql`
    fragment UserLocalFields on User {
  isSelected @client
}
    `;
export const BillingAccountLocalFieldsFragmentDoc = gql`
    fragment BillingAccountLocalFields on BillingAccount {
  isExpanded @client
}
    `;
export const ProductLocalFieldsFragmentDoc = gql`
    fragment ProductLocalFields on Product {
  isSelected @client
}
    `;
export const GetUsersDocument = gql`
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
    ${UserLocalFieldsFragmentDoc}
${BillingAccountLocalFieldsFragmentDoc}
${ProductLocalFieldsFragmentDoc}`;

/**
 * __useGetUsersQuery__
 *
 * To run a query within a React component, call `useGetUsersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUsersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUsersQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetUsersQuery(baseOptions?: Apollo.QueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
      }
export function useGetUsersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
        }
export function useGetUsersSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetUsersQuery, GetUsersQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetUsersQuery, GetUsersQueryVariables>(GetUsersDocument, options);
        }
export type GetUsersQueryHookResult = ReturnType<typeof useGetUsersQuery>;
export type GetUsersLazyQueryHookResult = ReturnType<typeof useGetUsersLazyQuery>;
export type GetUsersSuspenseQueryHookResult = ReturnType<typeof useGetUsersSuspenseQuery>;
export type GetUsersQueryResult = Apollo.QueryResult<GetUsersQuery, GetUsersQueryVariables>;
export const GetUserByIdDocument = gql`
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
    ${BillingAccountLocalFieldsFragmentDoc}
${UserLocalFieldsFragmentDoc}`;

/**
 * __useGetUserByIdQuery__
 *
 * To run a query within a React component, call `useGetUserByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUserByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUserByIdQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useGetUserByIdQuery(baseOptions: Apollo.QueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables> & ({ variables: GetUserByIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
      }
export function useGetUserByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
        }
export function useGetUserByIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
        }
export type GetUserByIdQueryHookResult = ReturnType<typeof useGetUserByIdQuery>;
export type GetUserByIdLazyQueryHookResult = ReturnType<typeof useGetUserByIdLazyQuery>;
export type GetUserByIdSuspenseQueryHookResult = ReturnType<typeof useGetUserByIdSuspenseQuery>;
export type GetUserByIdQueryResult = Apollo.QueryResult<GetUserByIdQuery, GetUserByIdQueryVariables>;
export const GetUiStateDocument = gql`
    query GetUIState {
  uiState @client {
    isUserFormOpen
  }
}
    `;

/**
 * __useGetUiStateQuery__
 *
 * To run a query within a React component, call `useGetUiStateQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUiStateQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUiStateQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetUiStateQuery(baseOptions?: Apollo.QueryHookOptions<GetUiStateQuery, GetUiStateQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUiStateQuery, GetUiStateQueryVariables>(GetUiStateDocument, options);
      }
export function useGetUiStateLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUiStateQuery, GetUiStateQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUiStateQuery, GetUiStateQueryVariables>(GetUiStateDocument, options);
        }
export function useGetUiStateSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetUiStateQuery, GetUiStateQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetUiStateQuery, GetUiStateQueryVariables>(GetUiStateDocument, options);
        }
export type GetUiStateQueryHookResult = ReturnType<typeof useGetUiStateQuery>;
export type GetUiStateLazyQueryHookResult = ReturnType<typeof useGetUiStateLazyQuery>;
export type GetUiStateSuspenseQueryHookResult = ReturnType<typeof useGetUiStateSuspenseQuery>;
export type GetUiStateQueryResult = Apollo.QueryResult<GetUiStateQuery, GetUiStateQueryVariables>;
export const GetCountsDocument = gql`
    query GetCounts {
  counts {
    users
    billingAccounts
  }
}
    `;

/**
 * __useGetCountsQuery__
 *
 * To run a query within a React component, call `useGetCountsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCountsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCountsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetCountsQuery(baseOptions?: Apollo.QueryHookOptions<GetCountsQuery, GetCountsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetCountsQuery, GetCountsQueryVariables>(GetCountsDocument, options);
      }
export function useGetCountsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetCountsQuery, GetCountsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetCountsQuery, GetCountsQueryVariables>(GetCountsDocument, options);
        }
export function useGetCountsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetCountsQuery, GetCountsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetCountsQuery, GetCountsQueryVariables>(GetCountsDocument, options);
        }
export type GetCountsQueryHookResult = ReturnType<typeof useGetCountsQuery>;
export type GetCountsLazyQueryHookResult = ReturnType<typeof useGetCountsLazyQuery>;
export type GetCountsSuspenseQueryHookResult = ReturnType<typeof useGetCountsSuspenseQuery>;
export type GetCountsQueryResult = Apollo.QueryResult<GetCountsQuery, GetCountsQueryVariables>;
export const OnCountsUpdatedDocument = gql`
    subscription OnCountsUpdated {
  countsUpdated {
    users
    billingAccounts
  }
}
    `;

/**
 * __useOnCountsUpdatedSubscription__
 *
 * To run a query within a React component, call `useOnCountsUpdatedSubscription` and pass it any options that fit your needs.
 * When your component renders, `useOnCountsUpdatedSubscription` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the subscription, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useOnCountsUpdatedSubscription({
 *   variables: {
 *   },
 * });
 */
export function useOnCountsUpdatedSubscription(baseOptions?: Apollo.SubscriptionHookOptions<OnCountsUpdatedSubscription, OnCountsUpdatedSubscriptionVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useSubscription<OnCountsUpdatedSubscription, OnCountsUpdatedSubscriptionVariables>(OnCountsUpdatedDocument, options);
      }
export type OnCountsUpdatedSubscriptionHookResult = ReturnType<typeof useOnCountsUpdatedSubscription>;
export type OnCountsUpdatedSubscriptionResult = Apollo.SubscriptionResult<OnCountsUpdatedSubscription>;