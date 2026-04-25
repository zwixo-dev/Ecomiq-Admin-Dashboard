import { ColorPickerComponent } from '@syncfusion/ej2-react-inputs';

import { Header } from "../components";

function handleColors(color){
    document.querySelector("#preview").style.backgroundColor = color.currentValue.hex;
}

function ColorPicker() {

  return (
    <div className="m-2 md:m-10 mt-24 p-2 md:p-10 bg-white rounded-3xl drop-shadow-xs border border-[#0809081b]">
      <Header category="App" title="Color Picker" />
      <div className="text-center">

        <div id="preview" />

        <div className="flex justify-center items-center flex-wrap gap-20 ">
          {/* inline pallete */}

          <div>
            <p className="text-2xl font-semibold mt-2 mb-4">Inline Pallete</p>
            <ColorPickerComponent 
            id="inline-pallete"
             mode="Palette"
              modeSwitcher={false}
               inline showButtons={false}
               change={handleColors}
                />
          </div>

          {/* inline picker */}
          <div>
            <p className="text-2xl font-semibold mt-2 mb-4">Inline Picker</p>
            <ColorPickerComponent 
            id="inline-picker" 
            mode="Picker" 
            modeSwitcher={false} 
            inline 
            showButtons={false}
            change={handleColors}
             />
          </div>

        </div>
      </div>
    </div>
  )
}

export default ColorPicker; 