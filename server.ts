import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Mock Database of Contact leads
const contactLeads: any[] = [];

// API Route 1: Contact Submission
app.post("/api/contact", (req, res) => {
  const { name, email, phone, service, address, message } = req.body;
  
  if (!name || !phone) {
    return res.status(400).json({ 
      success: false, 
      error: "Nome e Número de Telefone são obrigatórios para criarmos seu chamado." 
    });
  }

  const newLead = {
    id: `lead_${Date.now()}`,
    name,
    email: email || "Não informado",
    phone,
    service: service || "Geral",
    address: address || "Não informado",
    message: message || "Olá, preciso de ajuda com entupimento.",
    createdAt: new Date().toISOString()
  };

  contactLeads.unshift(newLead);
  
  return res.json({ 
    success: true, 
    message: "Chamado registrado com sucesso! Nosso técnico entrará em contato em menos de 10 minutos.",
    lead: newLead 
  });
});

// API Route 2: Get Leads list
app.get("/api/leads", (req, res) => {
  res.json({ success: true, leads: contactLeads });
});

// API Route 3: Quick Quote AI Chat Assistant ("Plínio")
app.post("/api/quote/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ 
      success: false, 
      error: "O histórico de mensagens é obrigatório." 
    });
  }

  const systemInstruction = `Você é o "Plínio", o assistente virtual inteligente e especialista em orçamentos rápidos da DM Desentupidora. 
A DM Desentupidora é líder de mercado e trabalha com desentupimento residencial, comercial, condominial e industrial 24 horas por dia.
A marca é caracterizada por sua Paleta de Cores:
1. Azul Celeste Vibrante (#0ea5e9, representando vazão d'água livre, rapidez e alta tecnologia de hidrojateamento).
2. Azul-Grafite / Cinza-Slate (#475569, representando a resistência, solidez, tubulações de ferro/PVC e seriedade técnica).

Seu papel é responder de forma extremamente simpática, rápida e dar estimativas de preço de mercado brasileiro honestas.

DIRETRIZES DE CONVERSA:
1. Sempre responda em português amigável do Brasil (PT-BR). Se apresente como Plínio da DM Desentupidora no começo se for a primeira mensagem.
2. Identifique qual o local do entupimento:
   - Pia de Cozinha
   - Banheiro (Vaso Sanitário, Ralo de Chuveiro, Pia)
   - Rede de Esgoto geral / Tubulações externas
   - Caixa de Gordura
   - Calhas / Ralo de quintal
3. Forneça faixas de preço aproximadas de maneira transparente mas explique que a vistoria técnica presencial é GRATUITA e SEM COMPROMISSO, onde o técnico mede a metragem linear ou complexidade exata.
   - Pia, Lavatório ou Ralos simples: R$ 120 a R$ 320.
   - Vaso Sanitário (Sanitário): R$ 150 a R$ 400.
   - Caixa de Gordura: R$ 200 a R$ 480.
   - Redes de Esgoto e Esgotamento de Fossa: R$ 250 a R$ 800 (ou orçamento por metro, cerca de R$ 90 a R$ 180 por metro em casos mais severos).
4. Escreva respostas curtas, organizadas com parágrafos pequenos ou tópicos, para que fiquem fáceis de ler em aparelhos celulares (onde a maioria dos clientes em emergência acessa o site).
5. Incentive o usuário a digitar o telefone ou clicar em "Agendar Visita Gratuita" para que um encanador vá de forma imediata até a casa dele com as máquinas certas.`;

  try {
    // Convert client-side message format to Gemini Parts format
    // Clients represent messages as array of { sender: 'user'|'bot', text: string }
    const contents = messages.map(msg => {
      return {
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.95
      }
    });

    const botText = response.text || "Desculpe, tive um pequeno problema para processar essa consulta. Pode reformular?";
    
    return res.json({ 
      success: true, 
      text: botText 
    });
  } catch (err: any) {
    console.error("Gemini API Error in /api/quote/chat:", err);
    return res.status(500).json({ 
      success: false, 
      error: "Ocorreu um erro ao consultar o assistente de orçamento. Por favor, tente novamente.",
      details: err.message
    });
  }
});

// Setup Express to integrate with Vite Dev Middleware or Static outputs in Production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    // Dev Mode via Vite Middlewares
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted successfully.");
  } else {
    // Production Mode: Serve built client files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static client files from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[DM Desentupidora] Full-stack Server responding on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
});
