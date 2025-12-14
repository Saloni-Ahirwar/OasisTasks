import React, { useState } from "react";

function App() {
  const [temp, setTemp] = useState("");
  const [scale, setScale] = useState("celsius");

  const convertTemp = () => {
    let value = parseFloat(temp);
    if (isNaN(value)) return null;

    let c, f, k;

    if (scale === "celsius") {
      c = value;
      f = (value * 9) / 5 + 32;
      k = value + 273.15;
    } else if (scale === "fahrenheit") {
      c = ((value - 32) * 5) / 9;
      f = value;
      k = c + 273.15;
    } else if (scale === "kelvin") {
      c = value - 273.15;
      f = (c * 9) / 5 + 32;
      k = value;
    }

    return { c, f, k };
  };

  const result = convertTemp();

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-blue-600 to-indigo-700 p-4">

      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-2xl text-white w-full max-w-sm">

        <h1 className="text-3xl font-semibold text-center mb-6 tracking-wide">
          Temperature Converter
        </h1>

        <input
          type="number"
          placeholder="Enter Temperature..."
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-white/30 outline-none mb-4 placeholder-white/70 text-white"
        />

        <select
          value={scale}
          onChange={(e) => setScale(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-white/30 outline-none mb-6 text-black"
        >
          <option className="text-black" value="celsius">Celsius (°C)</option>
          <option className="text-black" value="fahrenheit">Fahrenheit (°F)</option>
          <option className="text-black" value="kelvin">Kelvin (K)</option>
        </select>

        {result && (
          <div className="space-y-3 text-lg bg-black/20 p-4 rounded-lg">
            <p className="flex justify-between">
              <span>🌡 Celsius:</span>
              <strong>{result.c.toFixed(2)} °C</strong>
            </p>

            <p className="flex justify-between">
              <span>🔥 Fahrenheit:</span>
              <strong>{result.f.toFixed(2)} °F</strong>
            </p>

            <p className="flex justify-between">
              <span>❄️ Kelvin:</span>
              <strong>{result.k.toFixed(2)} K</strong>
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
