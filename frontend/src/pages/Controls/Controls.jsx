import React from "react";
import { Droplets, Wind, Sun } from "lucide-react";

function Controls() {
  return (
    <div className="min-h-screen bg-[#f4f4f4] p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl p-6 shadow-sm">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-[#1f3d35]">
            Control Center
          </h1>

          <p className="text-sm text-gray-500">
            Unified Industrial Interface • Zone 01 • Main Facility
          </p>
        </div>

        {/* Main Content */}
        <div className="flex gap-4">

          {/* Irrigation */}
          <div className="w-1/3">
            <div className="flex items-center gap-2 mb-3">
              <Droplets size={18} />
              <span className="font-medium">Irrigation Systems</span>
            </div>

            <div className="bg-[#fafafa] border rounded-2xl p-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-[10px] text-gray-400">
                  SYSTEM UNIT
                </span>

                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  ACTIVE
                </span>
              </div>

              <h2 className="text-2xl mb-5">Pump A</h2>

              <div className="flex justify-between items-center mb-5">
                <span className="text-sm">Power Status</span>

                <div className="w-11 h-6 bg-[#0B4A3A] rounded-full flex justify-end items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>

              <button className="w-full bg-gray-100 py-2 rounded-lg text-sm">
                Manual Override
              </button>
            </div>

            <div className="bg-[#fafafa] border rounded-2xl p-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-[10px] text-gray-400">
                  SYSTEM UNIT
                </span>

                <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                  IDLE
                </span>
              </div>

              <h2 className="text-2xl mb-5">Pump B</h2>

              <div className="flex justify-between items-center">
                <span className="text-sm">Power Status</span>

                <div className="w-11 h-6 bg-gray-300 rounded-full flex items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="bg-[#fafafa] border rounded-2xl p-4">
              <div className="flex justify-between mb-2">
                <span className="text-[10px] text-gray-400">
                  CHEMICALS
                </span>

                <span className="text-[10px] bg-red-100 text-red-500 px-2 py-1 rounded-full">
                  MANUAL
                </span>
              </div>

              <h2 className="text-xl mb-4">Nutrient Mixer</h2>

              <div className="flex justify-between mb-2">
                <span className="text-sm">Mix Concentration</span>
                <span>84%</span>
              </div>

              <input
                type="range"
                value="84"
                readOnly
                className="w-full accent-[#0B4A3A]"
              />
            </div>
          </div>

          {/* Ventilation */}
          <div className="w-1/3">
            <div className="flex items-center gap-2 mb-3">
              <Wind size={18} />
              <span className="font-medium">Ventilation</span>
            </div>

            <div className="bg-[#fafafa] border rounded-2xl p-4 mb-4">
              <h2 className="text-xl mb-4">Circulation Fans</h2>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border rounded-lg p-3">
                  <p className="mb-3">Fan 1</p>
                  <button className="w-full bg-[#0B4A3A] text-white rounded-md py-2">
                    ON
                  </button>
                </div>

                <div className="bg-white border rounded-lg p-3">
                  <p className="mb-3">Fan 2</p>
                  <button className="w-full bg-[#0B4A3A] text-white rounded-md py-2">
                    ON
                  </button>
                </div>

                <div className="bg-white border rounded-lg p-3 opacity-50">
                  <p className="mb-3">Fan 3</p>
                  <button className="w-full bg-gray-200 rounded-md py-2">
                    OFF
                  </button>
                </div>

                <div className="bg-white border rounded-lg p-3 opacity-50">
                  <p className="mb-3">Fan 4</p>
                  <button className="w-full bg-gray-200 rounded-md py-2">
                    OFF
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-[#fafafa] border rounded-2xl p-4">
              <div className="flex justify-between mb-3">
                <h2 className="text-xl">Roof Vents</h2>

                <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                  SYNC MODE
                </div>
              </div>

              <p className="text-sm text-gray-500 mb-4">
                External Airflow Regulation
              </p>

              <div className="flex justify-between mb-2">
                <span>Opening Angle</span>
                <span>45°</span>
              </div>

              <input
                type="range"
                value="45"
                readOnly
                className="w-full mb-4 accent-[#0B4A3A]"
              />

              <div className="flex gap-3">
                <button className="flex-1 bg-[#0B4A3A] text-white py-2 rounded-lg">
                  Open All
                </button>

                <button className="flex-1 bg-gray-100 py-2 rounded-lg">
                  Close All
                </button>
              </div>
            </div>
          </div>

          {/* Lighting */}
          <div className="w-1/3">
            <div className="flex items-center gap-2 mb-3">
              <Sun size={18} />
              <span className="font-medium">Lighting Control</span>
            </div>

            <div className="bg-[#fafafa] border rounded-2xl p-4">

              <div className="bg-white border rounded-xl p-3 mb-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Zone 1 & 2</p>
                    <p className="text-xs text-gray-500">Full Spectrum LED</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span>100%</span>

                    <div className="w-11 h-6 bg-[#0B4A3A] rounded-full flex justify-end items-center px-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-xl p-3 mb-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Zone 3 & 4</p>
                    <p className="text-xs text-gray-500">Vegetative Growth</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span>80%</span>

                    <div className="w-11 h-6 bg-[#0B4A3A] rounded-full flex justify-end items-center px-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-xl p-3 mb-4 opacity-50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Zone 5 & 6</p>
                    <p className="text-xs text-gray-500">Deep Red Bloom</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span>0%</span>

                    <div className="w-11 h-6 bg-gray-300 rounded-full flex items-center px-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0B4A3A] rounded-2xl p-4 text-white">
                <p className="mb-4">Master Dimmer</p>

                <input
                  type="range"
                  value="70"
                  readOnly
                  className="w-full mb-2 accent-[#0B4A3A]"
                />

                <div className="flex justify-between text-sm">
                  <span>Global Intensity</span>
                  <span>70%</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-6 border rounded-2xl bg-[#fafafa] p-4 flex justify-between items-center">

          <div>
            <p className="text-xs text-gray-400">POWER LOAD</p>
            <p className="font-semibold">12.4 kW</p>
          </div>

          <div>
            <p className="text-xs text-gray-400">UPTIME</p>
            <p className="font-semibold">14d 2h</p>
          </div>

          <div>
            <p className="text-xs text-gray-400">EFFICIENCY</p>
            <p className="font-semibold">98.2%</p>
          </div>

          <button className="bg-red-600 text-white px-6 py-3 rounded-xl">
            EMERGENCY SHUTDOWN
          </button>

          <button className="bg-[#6E8B84] text-white px-6 py-3 rounded-xl">
            Schedule Override
          </button>

        </div>

      </div>
    </div>
  );
}

export default Controls;