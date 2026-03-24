import React from 'react';
import ReactDOM from 'react-dom/client';
import { EventPage } from './pages/EventPage';
import { EventsPage } from './pages/EventsPage';
import { OverOnsPage } from './pages/OverOnsPage';
import { Provider } from './components/ui/provider';
import { Toaster } from './components/ui/toaster';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Root } from './components/Root';
import { EventsProvider } from './context/EventsContext';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        children: [
            {
                path: '/',
                element: <EventsPage />,
            },
            {
                path: '/event/:eventId',
                element: <EventPage />,
            },
            {
                path: '/over-ons',
                element: <OverOnsPage />,
            },
        ],
    },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Provider>
            <EventsProvider>
                <RouterProvider router={router} />
                <Toaster />
            </EventsProvider>
        </Provider>
    </React.StrictMode>,
);
