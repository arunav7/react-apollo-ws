import { useApolloClient, gql } from '@apollo/client';
import { useCallback } from 'react';

const LOCAL_USER_FRAGMENT = gql`
    fragment LocalUserFields on User {
        isSelected
    }
`;

export const useUserSelection = () => {
    const client = useApolloClient();

    const toggleUserSelection = useCallback(
        (userId: string) => {
            const cacheId = `User:${userId}`;
            const current = client.readFragment({
                id: cacheId,
                fragment: LOCAL_USER_FRAGMENT,
            });

            client.writeFragment({
                id: cacheId,
                fragment: LOCAL_USER_FRAGMENT,
                data: {
                    isSelected: !current?.isSelected,
                },
            });
        },
        [client]
    );

    return { toggleUserSelection };
};
