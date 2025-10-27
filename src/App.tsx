import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import CountsBanner from './components/CountsBanner';
import UserView from './components/UserView';

function App() {
    const [showUserView, setShowUserView] = useState(false);
    return (
        <div className='min-h-screen bg-gray-100 p-8'>
            <h1 className='text-3xl font-bold text-center mb-6 text-blue-600'>
                Customer Billing Dashboard
            </h1>
            <button onClick={() => setShowUserView((prev) => !prev)}>Toggle User View</button>
            <CountsBanner />
            {!!showUserView && <UserView />}
            <Toaster
                position='top-right'
                reverseOrder={false}
            />
        </div>
    );
}

export default App;
