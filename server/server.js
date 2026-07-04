import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Mock In-Memory Data Store
let systemState = {
  moisture: 58,
  waterTank: 85,
  rainwaterTank: 72,
  temperature: 31,
  humidity: 64,
  pumpStatus: "Stopped",
  internetStatus: "Connected"
};

// Historical Mock Data
const history = {
  moistureData: [65, 62, 58, 45, 55, 60],
  waterUsage: [120, 150, 80, 200, 90, 40, 110]
};

// --- REST APIs ---

app.get('/api/sensors', (req, res) => {
  res.json(systemState);
});

app.get('/api/history', (req, res) => {
  res.json(history);
});

app.get('/api/status', (req, res) => {
  res.json({
    pumpStatus: systemState.pumpStatus,
    internetStatus: systemState.internetStatus
  });
});

app.post('/api/pump/on', (req, res) => {
  systemState.pumpStatus = "Running";
  io.emit('sensor_update', systemState);
  res.json({ success: true, message: "Pump started", state: systemState });
});

app.post('/api/pump/off', (req, res) => {
  systemState.pumpStatus = "Stopped";
  io.emit('sensor_update', systemState);
  res.json({ success: true, message: "Pump stopped", state: systemState });
});

// --- Mock IoT Sensor Simulation ---

setInterval(() => {
  // If pump is OFF, moisture drops slowly
  if (systemState.pumpStatus === "Stopped") {
    if (systemState.moisture > 10) {
      systemState.moisture -= (Math.random() * 0.1); // Extremely slow evaporation (keeps water in soil for minutes)
    }
    // Slow natural water usage (approx 10L per minute = 1% per min = ~0.03% per 2s tick)
    if (systemState.waterTank > 0) {
      systemState.waterTank -= 0.033;
    }
  } 
  // If pump is ON, moisture increases and water tank drains faster
  else {
    if (systemState.moisture < 100) {
      systemState.moisture += 2; // Slower moisture increase so it feels more realistic
    }
    
    // Drain the water tank (approx 100L per min = 10% per min = ~0.33% per tick)
    if (systemState.waterTank > 0) {
      systemState.waterTank = Math.max(0, systemState.waterTank - 0.33); 
    }

    // Auto shut-off when moisture restored to 60%
    if (systemState.moisture >= 60) {
      systemState.pumpStatus = "Stopped";
    }
  }

  // Simulate rainwater collection and fluctuations
  if (Math.random() > 0.4 && systemState.rainwaterTank < 100) {
    systemState.rainwaterTank += 0.5;
  } else if (systemState.rainwaterTank > 0) {
    systemState.rainwaterTank -= 0.2;
  }

  // Live simulate water usage for today (the 7th item in the array, Sunday)
  if (systemState.pumpStatus === "Running") {
    history.waterUsage[6] += (Math.random() * 5); 
  } else {
    history.waterUsage[6] += (Math.random() * 0.5); // Slow background usage
  }

  // Slight random fluctuations for temp/humidity
  systemState.temperature += (Math.random() - 0.5) * 0.5;
  systemState.humidity += (Math.random() - 0.5) * 1;
  
  // Format numbers
  systemState.moisture = parseFloat(systemState.moisture.toFixed(1));
  systemState.temperature = parseFloat(systemState.temperature.toFixed(1));
  systemState.humidity = parseFloat(systemState.humidity.toFixed(1));
  systemState.waterTank = parseFloat(systemState.waterTank.toFixed(1));
  systemState.rainwaterTank = parseFloat(systemState.rainwaterTank.toFixed(1));
  history.waterUsage[6] = Math.round(history.waterUsage[6]);

  // Push new state to clients
  io.emit('sensor_update', systemState);
  io.emit('history_update', history);
}, 2000); // Update every 2 seconds

// --- Socket.IO Connections ---

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);
  
  // Send immediate state upon connection
  socket.emit('sensor_update', systemState);
  
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
