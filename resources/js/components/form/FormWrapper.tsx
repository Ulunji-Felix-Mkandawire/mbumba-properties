import type { ReactNode } from "react";

interface FormWrapperProps {
    children: ReactNode;
    onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

const FormWrapper = ({ children, onSubmit }: FormWrapperProps) => {
    return (
        <>
            <form onSubmit={onSubmit} className="mx-auto my-5 w-3/12">
                {children}
            </form>
        </>
    );
};

export default FormWrapper;
