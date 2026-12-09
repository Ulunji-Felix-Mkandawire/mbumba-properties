import { BeatLoader } from "react-spinners";

const Loader = () => {
    return (
        <div className="flex justify-center items-center h-6">
            <BeatLoader color="#202020" size={10} />
        </div>
    );
};

export default Loader;
