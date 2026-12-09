interface MetaProps {
    title: string;
    subtitle?: string;
}

const FormMeta = ({ title, subtitle }: MetaProps) => {
    return (
        <>
            <div className="text-center">
                <h2 className="font-medium text-xl">{title}</h2>
                <p className="text-muted-foreground text-sm">{subtitle}</p>
            </div>
        </>
    );
};

export default FormMeta;
