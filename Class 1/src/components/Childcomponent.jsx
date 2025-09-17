import PropTypes from "prop-types";
const Childcomponent = (props) => {
  return (
    <div>
      {props.children}
    </div>
  )
}

Childcomponent.propTypes = {
    children: PropTypes.array,
};

export default Childcomponent
