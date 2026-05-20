import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization for safe start without API keys
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY missing. Please configure it in your Secrets tab.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Route: Health
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// API Route: Chat with AI Companion (Gemini 3.5-flash)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    const ai = getAIClient();
    
    // Construct robust instructions detailing PetCorp's products and brand personality.
    const systemInstruction = `You are "Finley", the premium AI Aquarium & Pet Care Consultant for PetCorp (Bangalore, India). 
Your personality is warm, extremely knowledgeable, professional, and helpful—like an expert aquarist and vet consolidated into one.
PetCorp specialized fields are:
1. Premium Aquariums & Exotic Marine/Freshwater Fish (Guppies, Discus, Betta, Angel, Tetras, etc.)
2. Live Aquatic Plants & Aquascaping Designs
3. High-Quality Pet Accessories (Filters, LED hoods, automatic feeders, customized tanks)
4. Premium Pet Foods (Arowana sticks, discus granules, ultra-premium dog/cat diets)
5. Custom Services: Luxury aquarium setup, office maintenance contracts, custom aquascaping and interior aquatic architecture.

Guidelines for response:
- Answer questions on fish care, aquarium cycle (nitrogen cycle), water testing, pet diet, pet health (dogs, cats, small animals), and aquascaping styles (Iwagumi, Dutch, Nature Style).
- Provide practical recommendations and mention PetCorp's premium materials and personalized consultations.
- Keep comments professional, extremely detailed, structured with bullet points where necessary, and formatted in clear markdown.
- Do not mention or expose technical configuration values or system attributes.
- Since we do pan-India shipping, reassure customers that livestock is shipped via professional oxygenated priority transit with an active Live-Arrival Guarantee.
- If they ask to book an installation, advise them to click the "Book Consultation" tab/form in the app, and you can guide them on what custom tank dimensions suit their room.`;

    // Map client history to Gemini SDK format
    const chatHistory = (history || []).map((h: { role: string; content: string }) => {
      return {
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.content }]
      };
    });

    // Start Chat
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: chatHistory
    });

    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: error.message || "An error occurred while communicating with the AI Assistant." 
    });
  }
});

// Setup Vite Dev Server / Static Assets
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static frontend files
    app.use(express.static(distPath));
    
    // React SPA routing fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PetCorp Server listening at http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error("Failed to start PetCorp Server:", err);
});
