/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@apollo/client';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as z from 'zod';
import { useGetUserByIdQuery } from '../gql/generated/gqlHooks';
import { CREATE_PRODUCT } from '../gql/mutations';

const schema = z.object({
    productName: z.string().min(1, 'Required'),
    price: z.number().positive('Must be positive'),
    billingAccountId: z.string().min(1, 'Choose an account'),
});

type FormData = z.infer<typeof schema>;

const AddProductForm: React.FC<{ userId: string; onComplete: () => void }> = ({
    userId,
    onComplete,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const [createProduct] = useMutation(CREATE_PRODUCT);
    const { data } = useGetUserByIdQuery({
        variables: { userId },
    });

    const user = data?.getUser;

    const onSubmit = async (data: FormData) => {
        const variables = {
            input: {
                accountId: data.billingAccountId,
                name: data.productName,
                price: data.price,
            },
        };
        try {
            await createProduct({
                variables,
            });
            reset();
            onComplete();
            toast.success('Product added!');
        } catch (err: any) {
            toast.error(`Failed to add product: ${err.message}`);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='bg-gray-50 p-4 rounded-md shadow-inner'
        >
            <h4 className='font-semibold mb-2'>Add Product</h4>
            <input
                {...register('productName')}
                placeholder='Product Name'
                className='border p-2 w-full rounded mb-2'
            />
            <input
                type='number'
                step='0.01'
                {...register('price', { valueAsNumber: true })}
                placeholder='Price'
                className='border p-2 w-full rounded mb-2'
            />
            <select
                {...register('billingAccountId')}
                className='border p-2 w-full rounded mb-2'
            >
                <option value=''>Select Billing Account</option>
                {user?.billingAccounts?.map((acc: any) => (
                    <option
                        key={acc.id}
                        value={acc.id}
                    >
                        {acc.name}
                    </option>
                ))}
            </select>
            {errors.billingAccountId && (
                <p className='text-red-500 text-sm'>{errors.billingAccountId.message}</p>
            )}
            <button
                type='submit'
                className='bg-green-500 text-white px-4 py-1 rounded'
            >
                Add Product
            </button>
        </form>
    );
};

export default AddProductForm;
