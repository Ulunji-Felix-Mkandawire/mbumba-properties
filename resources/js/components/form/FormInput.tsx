interface FormInputProps extends Omit<
    React.ComponentProps<"input">,
    "onChange"
> {
    label: string;
    name: string;
    value: string;
    error?: string;
    onChange: (value: string) => void;
}

const FormInput = ({
    label,
    name,
    value,
    error,
    onChange,
    id,
    type = "text",
    className = "",
    ...rest
}: FormInputProps) => {
    // set iput id to value from id and if thats unavailable, get name
    const inputId = id ?? name;

    // set error id to the value from input id and post fix string error
    const errorId = `${inputId}-error`;
    return (
        <div className="flex flex-col gap-y-1 my-5">
            <label htmlFor={inputId} className="block font-medium text-sm">
                {label}
            </label>

            <input
                id={inputId}
                name={name}
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`${className} p-2 border border-muted-foreground rounded-md outline-0 w-full text-sm`}
                {...rest}
            />

            {error && (
                <p id={errorId} role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

export default FormInput;
