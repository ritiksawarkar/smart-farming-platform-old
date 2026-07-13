/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { db, isConfigured } from '../firebase';
import { collection, onSnapshot, query, orderBy, limit, addDoc } from 'firebase/firestore';

const TelemetryContext = createContext(null);

// Dynamic mock generator function for all 28 fields
export const generateMockTelemetry = (sensorId = "SENSOR-ZONE-A4", prevHeight = 18.5) => {
  const now = new Date();
  const tempOffset = (Math.random() - 0.5) * 2; // -1 to +1
  const humOffset = (Math.random() - 0.5) * 4;  // -2 to +2
  const moistOffset = (Math.random() - 0.5) * 3;
  const phOffset = (Math.random() - 0.5) * 0.2;
  const flowOffset = (Math.random() - 0.5) * 0.6;
  const lightOffset = Math.floor((Math.random() - 0.5) * 100);

  return {
    sensorid: sensorId,
    typeofcrop: "Romaine Lettuce",
    light_h: 16.5,
    temp_ty: "Daytime Optimal",
    key_element: "Nitrogen",
    crop_growth_st: "Vegetative",
    moisture_pe: parseFloat((72.4 + moistOffset).toFixed(1)),
    temperature: parseFloat((24.2 + tempOffset).toFixed(1)),
    humidity_pe: parseFloat((68.5 + humOffset).toFixed(1)),
    light_intensity: Math.max(0, Math.floor(850 + lightOffset)),
    soil_ph: parseFloat((6.4 + phOffset).toFixed(2)),
    nitrogen_ra: Math.max(0, Math.floor(140 + (Math.random() - 0.5) * 10)),
    phosphorous_ra: Math.max(0, Math.floor(55 + (Math.random() - 0.5) * 6)),
    potassium_ra: Math.max(0, Math.floor(210 + (Math.random() - 0.5) * 12)),
    water_flow_l: parseFloat(Math.max(0, 4.2 + flowOffset).toFixed(1)),
    battery_status: Math.max(5, Math.floor(88 - (Math.random() * 0.2))),
    soil_fertility: "Optimal",
    crop_health_st: "Healthy",
    pest_occurrence: "None",
    irrigation_efficiency: parseFloat((94.2 + (Math.random() - 0.5) * 2).toFixed(1)),
    yield_prediction: 480,
    actual_yield_kg: 465,
    crop_status: "Active",
    soil_type: "Clay Loam",
    plant_height: parseFloat((prevHeight + Math.random() * 0.05).toFixed(2)),
    soil_moisture: parseFloat((68.1 + moistOffset).toFixed(1)),
    device_status: "Online",
    values_updated_at: now.toISOString(),
  };
};

export const TelemetryProvider = ({ children }) => {
  const [activeSensorId, setActiveSensorId] = useState("SENSOR-ZONE-A4");
  const [telemetry, setTelemetry] = useState(null);
  const [history, setHistory] = useState([]);
  const [isMockMode, setIsMockMode] = useState(!isConfigured);
  const [loading, setLoading] = useState(true);

  // Toggle mock mode manually
  const toggleMockMode = () => {
    if (!isConfigured) {
      console.warn("Cannot disable Mock Mode: Firebase environment variables are not configured.");
      return;
    }
    setIsMockMode(prev => !prev);
  };

  // Save new telemetry record (wrapped in useCallback to prevent infinite effect triggers)
  const saveTelemetry = useCallback(async (newData) => {
    const dataWithTimestamp = {
      ...newData,
      values_updated_at: new Date().toISOString()
    };

    if (isConfigured && !isMockMode) {
      try {
        await addDoc(collection(db, 'telemetry'), dataWithTimestamp);
        console.log('✅ Telemetry saved to Firestore!');
      } catch (error) {
        console.error('❌ Error saving telemetry to Firestore: ', error);
      }
    } else {
      // Local simulation update
      setTelemetry(dataWithTimestamp);
      setHistory(prev => [dataWithTimestamp, ...prev.slice(0, 19)]);
    }
  }, [isMockMode]);

  // Effect for Firebase vs. Simulation
  useEffect(() => {
    if (isConfigured && !isMockMode) {
      console.log("Connecting to Firestore live telemetry feed...");
      const q = query(
        collection(db, 'telemetry'),
        orderBy('values_updated_at', 'desc'),
        limit(20)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const records = [];
        snapshot.forEach((doc) => {
          records.push({ id: doc.id, ...doc.data() });
        });

        if (records.length > 0) {
          setTelemetry(records[0]);
          setHistory(records);
          setLoading(false);
        } else {
          // Empty DB: automatically seed initial record
          console.log("Firestore telemetry collection is empty. Seeding initial record...");
          const seedData = generateMockTelemetry(activeSensorId);
          saveTelemetry(seedData);
        }
      }, (error) => {
        console.error("Firestore onSnapshot error:", error);
        // Fallback to simulation on permission or connection error
        setIsMockMode(true);
      });

      return () => unsubscribe();
    } else {
      // Simulation / Mock Mode setup
      console.log("Running in simulation mode. Generating mock data series...");

      // Generate initial history
      let currentHeight = 15.2;
      const initialHistory = [];
      for (let i = 0; i < 15; i++) {
        const timeOffset = new Date(Date.now() - (15 - i) * 3 * 3600 * 1000); // 3-hour increments
        const mockItem = generateMockTelemetry(activeSensorId, currentHeight);
        mockItem.values_updated_at = timeOffset.toISOString();
        initialHistory.push(mockItem);
        currentHeight = mockItem.plant_height;
      }

      // Reverse so index 0 is newest
      const sortedHistory = initialHistory.reverse();
      setTimeout(() => {
        setTelemetry(sortedHistory[0]);
        setHistory(sortedHistory);
        setLoading(false);
      }, 0);

      // Setup simulated interval update
      const interval = setInterval(() => {
        setTelemetry(prev => {
          const nextHeight = prev ? prev.plant_height : 18.5;
          const nextTelemetry = generateMockTelemetry(activeSensorId, nextHeight);
          setHistory(prevHist => [nextTelemetry, ...prevHist.slice(0, 19)]);
          return nextTelemetry;
        });
      }, 5000); // Update every 5 seconds for visual effect

      return () => clearInterval(interval);
    }
  }, [isMockMode, activeSensorId, saveTelemetry]);

  return (
    <TelemetryContext.Provider
      value={{
        telemetry,
        history,
        isConfigured,
        isMockMode,
        activeSensorId,
        loading,
        setActiveSensorId,
        toggleMockMode,
        saveTelemetry
      }}
    >
      {children}
    </TelemetryContext.Provider>
  );
};

export const useTelemetry = () => {
  const context = useContext(TelemetryContext);
  if (!context) {
    throw new Error('useTelemetry must be used within a TelemetryProvider');
  }
  return context;
};
