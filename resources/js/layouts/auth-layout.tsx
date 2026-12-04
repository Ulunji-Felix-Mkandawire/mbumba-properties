import type { ReactNode } from 'react';

interface AuthProps {
    children: ReactNode;
}

const AuthLayout = ({ children }: AuthProps) => {
    return (
        <>
            <p className="text-center text-primary">Auth Layout</p>
            <main>{children}</main>
        </>
    );
};

export default AuthLayout;
