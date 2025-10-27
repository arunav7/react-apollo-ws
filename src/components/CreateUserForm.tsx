import { useMutation } from '@apollo/client';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as z from 'zod';
import { CREATE_USER } from '../gql/mutations';

const schema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email'),
});

type FormData = z.infer<typeof schema>;

const CreateUserForm: React.FC<{ onClose: () => void; onComplete: () => void }> = ({
    onClose,
    onComplete,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>({ resolver: zodResolver(schema) });

    const [createUser] = useMutation(CREATE_USER);

    const onSubmit = async (data: FormData) => {
        console.log({ data });
        const variables = {
            input: {
                name: data?.name,
                email: data?.email,
            },
        };
        try {
            await createUser({ variables });
            toast.success('User created!');
            reset();
            onComplete();
            onClose();
        } catch {
            toast.error('Failed to create user');
        }
    };

    return (
        <div className='fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50'>
            <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md'>
                <h2 className='text-xl font-semibold mb-4'>Create New User</h2>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className='space-y-4'
                >
                    <div>
                        <input
                            {...register('name')}
                            placeholder='Name'
                            className='w-full border rounded px-3 py-2'
                        />
                        {errors.name && (
                            <p className='text-red-500 text-sm'>{errors.name.message}</p>
                        )}
                    </div>
                    <div>
                        <input
                            {...register('email')}
                            placeholder='Email'
                            className='w-full border rounded px-3 py-2'
                        />
                        {errors.email && (
                            <p className='text-red-500 text-sm'>{errors.email.message}</p>
                        )}
                    </div>
                    <div className='flex justify-between'>
                        <button
                            type='submit'
                            className='bg-blue-600 text-white px-4 py-2 rounded'
                        >
                            Create
                        </button>
                        <button
                            type='button'
                            className='text-gray-500'
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateUserForm;
