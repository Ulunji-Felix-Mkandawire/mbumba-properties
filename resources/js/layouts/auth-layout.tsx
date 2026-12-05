import TopNavigation from '@/components/navigation/TopNavigation';
import type { ReactNode } from 'react';

interface AuthProps {
    children: ReactNode;
}

const AuthLayout = ({ children }: AuthProps) => {
    return (
        <>
            <TopNavigation />
            <main>{children}</main>
        </>
    );
};

export default AuthLayout;
