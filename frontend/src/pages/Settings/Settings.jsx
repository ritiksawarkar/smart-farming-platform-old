import React, {useState} from 'react'
import {User, Bell, SlidersHorizontal, Radio, Thermometer, Droplet, Sun } from "lucide-react"
function Settings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className='flex min-h-screen bg-[#F6F6F6]'>
      <div className='w-2/12 flex flex-col text-xs pt-6 pl-5 pr-2 gap-5 border-r-2'>
        <div className='flex pl-3 gap-1 p-2 rounded-xl hover:bg-white'>
          <User size={20} /> 
          <span>Profile</span>
        </div>
        <div className='flex pl-3 gap-1 p-2 rounded-xl hover:bg-white'>
          <Bell size={20} />
          <span>Notification</span>
        </div>
        <div className='flex pl-3 gap-1 p-2 rounded-xl hover:bg-white'>
          <SlidersHorizontal size={20} />
          <span>Threshhold</span>
        </div>
        <div className='flex pl-3 gap-1 p-2 rounded-xl hover:bg-white'>
          <Radio size={20} />
          <span>Sensor</span>
        </div>
      </div>

      <div className='w-10/12 flex flex-col items-center gap-8 mt-6'>
        <div className='w-10/12 bg-white p-4 rounded-3xl shadow-md'>
          <div className='flex mb-4'><Thermometer size={27} className='mt-1 text-[#0B4A3A]'/><span><h1 className='text-2xl text-[#0B4A3A]'>Thermometer Limits</h1></span></div>
          <div className='flex gap-8'>
            <div className='w-1/2'>
              <div className='flex justify-between mb-3'>
                <span className='text-xs mt-3'>MINIMUM LIMIT</span>
                <span className='text-2xl'>18.5{"\u00B0"}C</span>
              </div>
              <input type="range" className='w-[100%] mb-3  accent-[#0B4A3A]'/>
              <p className='text-sm'>Triggers heating protocol if temperature drops below this value</p>
            </div>
            <div className='w-1/2'>
              <div className='flex justify-between mb-3'>
                <span className='text-xs mt-3'>MAXIMUM LIMIT</span>
                <span className='text-2xl'>28.5{"\u00B0"}C</span>
              </div>
              <input type="range" className='w-[100%] mb-3  accent-[#0B4A3A]'/>
              <p className='text-sm'>Activates emergency cooling fans and nutrient chillers</p>
            </div>
          </div>
        </div>


        <div className='bg-white w-10/12 rounded-3xl p-4 shadow-md'>
          <h1 className='text-2xl flex gap-2 mb-4'>
            <Droplet size={27} className='mt-1 text-[#0B4A3A]' /> <span className='text-[#0B4A3A]'>Humidity Alaram Setpoints</span>
          </h1>
          <div className='flex w-[100%] bg-[#F6F6F6] p-3 rounded-xl shadow-sm mb-4'>
            <div className='w-[50%]'>
              <div className='text-sm text-[#0B4A3A]'>Low Humidity Critical Alert</div>
              <div className='text-xs'>Current 45% RH</div>
            </div>

            <div className='w-[50%] flex justify-end mr-2 mt-2'>
              <button
                onClick={() => setEnabled(!enabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  enabled ? "bg-emerald-100" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-emerald-900 transition-transform ${
                    enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <span className='ml-2'>Enabled</span>
            </div>

          </div>

          <div className='flex justify-between'>
            <div className='p-4 w-[20%] text-center border-4 border-[#F6F6F6] rounded-xl'>
              <h5 className='text-xs mb-2'>Warning Level</h5>
              <div className='text-3xl text-[#0B4A3A]'>55%</div>
            </div>
            <div className='p-4 w-[20%] text-center border-4 border-[#F6F6F6] rounded-xl'>
              <h5 className='text-xs mb-2'>Optimal Range</h5>
              <div className='text-3xl text-[#0B4A3A]'>65-70%</div>
            </div>
            <div className='p-4 w-[20%] text-center border-4 border-[#F6F6F6] rounded-xl'>
              <h5 className='text-xs mb-2'>Upper Critical</h5>
              <div className='text-3xl text-[#0B4A3A]'>85%</div>
            </div>
          </div>
        </div>


        <div className='flex w-10/12 gap-6 mb-3'>
          <div className='w-[50%] bg-white p-4  rounded-xl shadow-md'>
            <h3 className='flex gap-1 mb-3'>
              <Droplet size={25} className='mt-1 text-[#0B4A3A]' />
              <span className='text-xl text-[#0B4A3A]'>Soil Moisture</span>
            </h3>

            <div className='flex mb-2'>
              <div className='w-[50%]'>
                <div className='text-sm'>Drift Offset</div>
                <div className='text-sm'>+2.4 RH</div>
              </div>
              <div className='flex w-[50%]'>
                <button className='bg-[#003B2D] text-white w-40 ml-auto rounded-xl'>Clibrate</button>
              </div>
            </div>
          </div>

          <div className='w-[50%] bg-white p-4 rounded-xl shadow-md'>
            <h3 className='flex gap-1 mb-3'>
              <Sun size={25} className='mt-1 text-[#0B4A3A]' />
              <span className='text-xl text-[#0B4A3A]'>PAR Sensor</span>
            </h3>

            <div className='flex mb-2'>
              <div className='w-[50%]'>
                <div className='text-sm'>Lumen Intensity</div>
                <div className='text-sm'>98.2% Accuracy</div>
              </div>
              <div className='flex ml-auto'>
                <button className='bg-[#003B2D] text-white w-40 rounded-xl'>Clibrate</button>
              </div>
            </div>
          </div>
        </div>

        <div className='flex justify-center w-10/12 gap-x-72'>
          <div className='w-48 text-center bg-[#003B2D] text-white p-2 rounded-md'>Discard Changes</div>
          <div className='w-48 text-center bg-[#003B2D] text-white p-2 rounded-md'>Apply New Threshould</div>
        </div> 
      </div>
    </div>
  )
}

export default Settings