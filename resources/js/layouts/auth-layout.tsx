import type { ReactNode } from "react";

interface AuthProps {
    children: ReactNode;
}

const AuthLayout = ({ children }: AuthProps) => {
    return (
        <>
            <p className="text-primary text-center">Auth Layout</p>
            <main>{children}</main>
        </>
    );
};

export default AuthLayout;
