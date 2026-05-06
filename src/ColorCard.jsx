const ColorCard = (props) => {
  return (
    <div className="card">
      {/* Upper part with the color background */}
      <div 
        className="color-box" 
        style={{ backgroundColor: props.hexCode }}
      ></div>
      
      {/* Lower part with text */}
      <div className="details">
        <h3>{props.hexCode}</h3>
        <p style={{ color: props.hexCode }}>{props.name}</p>
      </div>
    </div>
  );
};

export default ColorCard;