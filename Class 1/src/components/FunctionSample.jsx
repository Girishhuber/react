import PropTypes from "prop-types";

const FunctionSample = (props) => {
    const {handleclick} = props;
  return (
    <div>
      <p>This is a function component</p>
      <button onClick={handleclick}>click me</button>
    </div>
  )
}
FunctionSample.propTypes={
    handleclick:PropTypes.func.isRequired,
}

export default FunctionSample
