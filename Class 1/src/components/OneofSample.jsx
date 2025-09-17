import PropTypes from "prop-types";
const OneofSample = (props) => {
    const{color} = props;
  return (
    <div style = {{color}}>
      <p>Hello{color}</p>
    </div>
  )
}
OneofSample.propTypes = {
    color:PropTypes.oneOf(["red","green"]).isRequired
}

export default OneofSample
