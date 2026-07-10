import React, { useState, useEffect } from 'react';
import { Sliders, RefreshCw, Send, Settings2, ToggleLeft, ToggleRight } from 'lucide-react';
import { useTelemetry, generateMockTelemetry } from '../../context/TelemetryContext';

const TelemetrySimulator = () => {
  const { telemetry, isConfigured, isMockMode, toggleMockMode, saveTelemetry } = useTelemetry();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(telemetry);

  // Sync state with telemetry data when it loads
  useEffect(() => {
    if (telemetry && !formData) {
      const timer = setTimeout(() => {
        setFormData({ ...telemetry });
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [telemetry, formData]);

  if (!formData) return null;

  const handleInputChange = (field, val) => {
    let parsedVal = val;
    if (['temperature', 'humidity_pe', 'moisture_pe', 'soil_ph', 'nitrogen_ra', 'phosphorous_ra', 'potassium_ra', 'water_flow_l', 'battery_status', 'irrigation_efficiency', 'yield_prediction', 'actual_yield_kg', 'plant_height', 'soil_moisture', 'light_h', 'light_intensity'].includes(field)) {
      parsedVal = parseFloat(val) || 0;
    }
    setFormData(prev => ({
      ...prev,
      [field]: parsedVal
    }));
  };

  const handleRandomize = () => {
    const randomData = generateMockTelemetry(formData.sensorid, formData.plant_height);
    setFormData(randomData);
    saveTelemetry(randomData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveTelemetry(formData);
  };

  return (
    <div className="bg-[#131c2e]/90 backdrop-blur-md border border-slate-800/80 rounded-2xl shadow-2xl transition-all duration-300">
      {/* Header - Collapsible Click Area */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-800/20 rounded-2xl select-none"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">Developer Telemetry Control</h3>
            <p className="text-xs text-gray-400">Simulate and push telemetry states in real time</p>
          </div>
        </div>

        <div className="flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
          {/* Mode Toggler */}
          <div className="flex items-center gap-2 bg-[#0a0f1a] px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="text-xs font-semibold text-gray-300">Mock Mode:</span>
            <button
              onClick={toggleMockMode}
              className={`p-0.5 rounded-full transition-colors ${isMockMode ? 'text-[#00ff88]' : 'text-gray-400'}`}
              title={isConfigured ? "Toggle simulation vs live Firebase database" : "Firebase environment not configured (Locked to Mock)"}
            >
              {isMockMode ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 bg-[#0a0f1a] text-gray-400 hover:text-white rounded-lg border border-slate-800"
          >
            <Settings2 className={`w-4 h-4 transform transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#00ff88]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {isOpen && (
        <form onSubmit={handleSubmit} className="p-6 border-t border-slate-800/80 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Column 1: Core Environment */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pb-1.5 border-b border-slate-800">Core Environment</h4>

              <div className="space-y-1.5">
                <label className="text-[11px] text-gray-400 font-semibold block">Air Temperature (°C)</label>
                <input
                  type="number" step="0.1" value={formData.temperature}
                  onChange={(e) => handleInputChange('temperature', e.target.value)}
                  className="w-full bg-[#0a0f1a] border border-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00ff88]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] text-gray-400 font-semibold block">Air Humidity (%)</label>
                <input
                  type="number" step="0.1" value={formData.humidity_pe}
                  onChange={(e) => handleInputChange('humidity_pe', e.target.value)}
                  className="w-full bg-[#0a0f1a] border border-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00ff88]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] text-gray-400 font-semibold block">Ambient Moisture (%)</label>
                <input
                  type="number" step="0.1" value={formData.moisture_pe}
                  onChange={(e) => handleInputChange('moisture_pe', e.target.value)}
                  className="w-full bg-[#0a0f1a] border border-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00ff88]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] text-gray-400 font-semibold block">Light Intensity (Lux)</label>
                <input
                  type="number" value={formData.light_intensity}
                  onChange={(e) => handleInputChange('light_intensity', e.target.value)}
                  className="w-full bg-[#0a0f1a] border border-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00ff88]"
                />
              </div>
            </div>

            {/* Column 2: Soil & Nutrients */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider pb-1.5 border-b border-slate-800">Soil & Nutrients</h4>

              <div className="space-y-1.5">
                <label className="text-[11px] text-gray-400 font-semibold block">Soil Moisture (%)</label>
                <input
                  type="number" step="0.1" value={formData.soil_moisture}
                  onChange={(e) => handleInputChange('soil_moisture', e.target.value)}
                  className="w-full bg-[#0a0f1a] border border-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00ff88]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] text-gray-400 font-semibold block">Soil pH (0-14)</label>
                <input
                  type="number" step="0.01" value={formData.soil_ph}
                  onChange={(e) => handleInputChange('soil_ph', e.target.value)}
                  className="w-full bg-[#0a0f1a] border border-slate-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#00ff88]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-semibold block">Nitrogen (N)</label>
                  <input
                    type="number" value={formData.nitrogen_ra}
                    onChange={(e) => handleInputChange('nitrogen_ra', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00ff88]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-semibold block">Phosphorus (P)</label>
                  <input
                    type="number" value={formData.phosphorous_ra}
                    onChange={(e) => handleInputChange('phosphorous_ra', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00ff88]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-semibold block">Potassium (K)</label>
                  <input
                    type="number" value={formData.potassium_ra}
                    onChange={(e) => handleInputChange('potassium_ra', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00ff88]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Fertility Index</label>
                  <select
                    value={formData.soil_fertility}
                    onChange={(e) => handleInputChange('soil_fertility', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00ff88] text-white"
                  >
                    <option value="Optimal">Optimal</option>
                    <option value="Stable">Stable</option>
                    <option value="Low">Low</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Soil Type</label>
                  <input
                    type="text" value={formData.soil_type}
                    onChange={(e) => handleInputChange('soil_type', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00ff88]"
                  />
                </div>
              </div>
            </div>

            {/* Column 3: Crop Metrics */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider pb-1.5 border-b border-slate-800">Crop Biology</h4>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Crop Type</label>
                  <input
                    type="text" value={formData.typeofcrop}
                    onChange={(e) => handleInputChange('typeofcrop', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Growth Stage</label>
                  <input
                    type="text" value={formData.crop_growth_st}
                    onChange={(e) => handleInputChange('crop_growth_st', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Health Status</label>
                  <select
                    value={formData.crop_health_st}
                    onChange={(e) => handleInputChange('crop_health_st', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none text-white"
                  >
                    <option value="Healthy">Healthy</option>
                    <option value="Warning">Warning</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Crop Status</label>
                  <input
                    type="text" value={formData.crop_status}
                    onChange={(e) => handleInputChange('crop_status', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Plant Height (cm)</label>
                  <input
                    type="number" step="0.1" value={formData.plant_height}
                    onChange={(e) => handleInputChange('plant_height', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Pest Presence</label>
                  <select
                    value={formData.pest_occurrence}
                    onChange={(e) => handleInputChange('pest_occurrence', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 text-white"
                  >
                    <option value="None">None</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Column 4: System & AI Predictions */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider pb-1.5 border-b border-slate-800">System & AI</h4>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Sensor ID</label>
                  <input
                    type="text" value={formData.sensorid}
                    onChange={(e) => handleInputChange('sensorid', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 text-gray-300 font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Device Status</label>
                  <select
                    value={formData.device_status}
                    onChange={(e) => handleInputChange('device_status', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5 text-white"
                  >
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Water Flow (L/m)</label>
                  <input
                    type="number" step="0.1" value={formData.water_flow_l}
                    onChange={(e) => handleInputChange('water_flow_l', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Battery (%)</label>
                  <input
                    type="number" value={formData.battery_status}
                    onChange={(e) => handleInputChange('battery_status', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Irrigation Eff. (%)</label>
                  <input
                    type="number" step="0.1" value={formData.irrigation_efficiency}
                    onChange={(e) => handleInputChange('irrigation_efficiency', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-semibold block">Light Hours</label>
                  <input
                    type="number" step="0.1" value={formData.light_h}
                    onChange={(e) => handleInputChange('light_h', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-semibold block">Temp Cycle Type</label>
                  <input
                    type="text" value={formData.temp_ty}
                    onChange={(e) => handleInputChange('temp_ty', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-semibold block">Key Element Needed</label>
                  <input
                    type="text" value={formData.key_element}
                    onChange={(e) => handleInputChange('key_element', e.target.value)}
                    className="w-full bg-[#0a0f1a] border border-slate-800 text-xs rounded-lg px-2 py-1.5"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Action Row */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/80">
            <button
              type="button"
              onClick={handleRandomize}
              className="flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-700/60 bg-[#0d1424] hover:bg-slate-800 text-gray-300 hover:text-white transition-all shadow-md active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Auto-Randomize Tick
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-[#00ff88] text-black hover:brightness-110 transition-all font-bold shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              Push Telemetry State
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TelemetrySimulator;
