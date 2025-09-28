import PropTypes from "prop-types";
import { IoCheckmarkCircleOutline } from "react-icons/io5";


const Feature = ({feature}) => {
    return (
        <div>
            <p className="flex gap-2 items-center "> <IoCheckmarkCircleOutline  /> {feature}</p>
        </div>
    );
};
Feature.propTypes ={
    feature:PropTypes.string
}
export default Feature;