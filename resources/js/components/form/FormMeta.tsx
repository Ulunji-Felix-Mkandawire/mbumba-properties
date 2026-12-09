interface MetaProps {
    title: string;
    subtitle?: string;
}

const FormMeta = ({ title, subtitle }: MetaProps) => {
    return (
        <>
            <div className="text-center">
                <h2 className="font-medium text-text-primary dark:text-text-primary text-xl">
                    {title}
                </h2>
                <p className="text-text-subtle dark:text-text-subtle text-sm">
                    {subtitle}
                </p>
            </div>
        </>
    );
};

export default FormMeta;
