import type { ReactNode } from "react";

interface FormButtonProps {
    title: string | ReactNode;
    className?: string;
    disabled?: boolean;
    type: "submit" | "reset" | "button" | undefined;
}

const FormButton = ({
    title,
    className,
    disabled,
    type,
    ...rest
}: FormButtonProps) => {
    return (
        <>
            <button
                type={type}
                disabled={disabled}
                className={`${className} w-full text-center py-2 rounded-lg font-medium bg-foreground text-white dark:text-black cursor-pointer`}
                {...rest}
            >
                {title}
            </button>
        </>
    );
};

export default FormButton;
