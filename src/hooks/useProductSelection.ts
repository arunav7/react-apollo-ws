import { useApolloClient, gql } from '@apollo/client';

const LOCAL_PRODUCT_FRAGMENT = gql`
    fragment ProductFields on Product {
        isSelected
    }
`;

export const useProductSelection = () => {
    const client = useApolloClient();

    const toggleProductSelection = (id: string) => {
        const cacheId = `Product:${id}`;
        const current = client.readFragment({ id: cacheId, fragment: LOCAL_PRODUCT_FRAGMENT });

        client.writeFragment({
            id: cacheId,
            fragment: LOCAL_PRODUCT_FRAGMENT,
            data: { isSelected: !current?.isSelected },
        });
    };

    return { toggleProductSelection };
};
