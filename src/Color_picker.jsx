import { useState } from "react";

function ColorPicker(){

    const [color,setColor] = useState("#FFFFFF");

    const changeColor = (event)=>
        setColor(event.target.value);

    return(<div className="fullpage">
        <h1>Color Picker</h1>
        <div className="color_picker_body" style={{backgroundColor:color}}>
            <h2>Selected color : {color}</h2>
        </div>
        <label> Select the Color in format :
            <input type="color" value={color} onChange={changeColor} />
        </label>
    </div>)
}

export default ColorPicker;