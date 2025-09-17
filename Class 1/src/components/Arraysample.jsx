import PropTypes from "prop-types";
const Arraysample = (props) => {
  const {items} = props;
  return (
    <div>
      <h2>Item List</h2>
      <ul>
        {items.map((item)=>(
          <li key = {item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  )
}

Arraysample.propTypes={
  items:PropTypes.arrayOf(PropTypes.shape({
    id:PropTypes.number.isRequired,
    name:PropTypes.string.isRequired,}
  )) 
}

export default Arraysample;
