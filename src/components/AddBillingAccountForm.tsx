/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@apollo/client';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as z from 'zod';
import { CREATE_BILLING_ACCOUNT } from '../gql/mutations';

const schema = z.object({
    billingAccountName: z.string().min(1, 'Required'),
});

type FormData = z.infer<typeof schema>;

const AddBillingAccountForm: React.FC<{ userId: string; onComplete: () => void }> = ({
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

    const [createBillingAccount] = useMutation(CREATE_BILLING_ACCOUNT);

    const onSubmit = async (data: FormData) => {
        const variables = {
            input: {
                userId,
                name: data.billingAccountName,
            },
        };
        try {
            await createBillingAccount({ variables });
            reset();
            onComplete();
            toast.success('Billing account added!');
        } catch (err: any) {
            toast.error(`Failed to add billing account: ${err.message}`);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='bg-gray-50 p-4 rounded-md shadow-inner'
        >
            <h4 className='font-semibold mb-2'>Add Billing Account</h4>
            <input
                {...register('billingAccountName')}
                placeholder='Account Name'
                className='border p-2 w-full rounded'
            />
            {errors.billingAccountName && (
                <p className='text-red-500 text-sm'>{errors.billingAccountName.message}</p>
            )}
            <button
                type='submit'
                className='mt-2 bg-blue-500 text-white px-4 py-1 rounded'
            >
                Add
            </button>
        </form>
    );
};

export default AddBillingAccountForm;
