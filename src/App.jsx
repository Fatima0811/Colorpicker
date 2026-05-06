import ColorCard from "./ColorCard";
import { colors } from "./colorData";
import "./App.css";

function App() {
  return (
    <div className="container">
      {colors.map((item, index) => (
        <ColorCard 
          key={index} 
          hexCode={item.code} 
          name={item.name} 
        />
      ))}
    </div>
  );
}

export default App;