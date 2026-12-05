import { createInertiaApp } from '@inertiajs/react';
import AuthLayout from './layouts/auth-layout';
import AppLayout from './layouts/app-layout';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    progress: {
        color: '#4B5563',
    },
    pages: {
        path: './pages',
        extension: '.tsx',
    },

    layout: (name) => {
        if (name.startsWith('auth/') || name.startsWith('guest/')) {
            return AuthLayout;
        }

        return AppLayout;
    },
});
