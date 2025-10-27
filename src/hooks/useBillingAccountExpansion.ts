import { useApolloClient, gql } from '@apollo/client';
import { useCallback } from 'react';

const LOCAL_BILLING_FRAGMENT = gql`
    fragment BillingAccountFields on BillingAccount {
        isExpanded
    }
`;

export const useBillingAccountExpansion = () => {
    const client = useApolloClient();

    const toggleBillingAccount = useCallback(
        (id: string) => {
            const cacheId = `BillingAccount:${id}`;
            const current = client.readFragment({ id: cacheId, fragment: LOCAL_BILLING_FRAGMENT });

            client.writeFragment({
                id: cacheId,
                fragment: LOCAL_BILLING_FRAGMENT,
                data: { isExpanded: !current?.isExpanded },
            });
        },
        [client]
    );

    return { toggleBillingAccount };
};
