const express = require('express'); // configura o servidor web.
const bodyParser = require('body-parser');
const axios = require('axios'); // Importa a biblioteca Axios para fazer requisições HTTP (requisições para a API do Gemini)
const path = require('path'); // Módulo 'path' para resolver caminhos de arquivo
const app = express();
const port = 3000; 

// Chave da API do Gemini (MANTIDA NO BACKEND para segurança)
const GEMINI_API_KEY = "Sua chave aqui"; // Substitua pela sua chave da API do Gemini

// Middleware
// Aumenta o limite de corpo de requisição para lidar com o tamanho grande dos dados da imagem (base64)
app.use(bodyParser.json({ limit: '50mb' })); 

// Serve arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public'))); 

// --- Endpoint de OCR (YOLO + Gemini Vision) ---
app.post('/api/ocr', async (req, res) => {
    const { imageData, prompt } = req.body;

    if (!imageData || !prompt) {
        return res.status(400).json({ error: "Dados de imagem e prompt são necessários." });
    }

    const payload = {
        contents: [{
            role: "user",
            parts: [
                { text: prompt },
                {
                    inlineData: {
                        mimeType: "image/webp", 
                        data: imageData
                    }
                }
            ]
        }],
 generationConfig: {
            temperature: 0.2,
            topK: 32,
            topP: 1,
            maxOutputTokens: 2048,
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    text_blocks: {
                        type: "ARRAY",
                        items: { type: "STRING" },
                        description: "Array de strings contendo o texto extraído de cada área"
                    },
                    boxes: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                x: { type: "NUMBER", description: "Coordenada X do canto superior esquerdo" },
                                y: { type: "NUMBER", description: "Coordenada Y do canto superior esquerdo" },
                                width: { type: "NUMBER", description: "Largura da caixa delimitadora" },
                                height: { type: "NUMBER", description: "Altura da caixa delimitadora" }
                            },
                            required: ["x", "y", "width", "height"],
                            description: "Coordenadas da caixa delimitadora para o bloco de texto correspondente" // Adicionei a descrição para clareza
                        }
                    }
                },
                required: ["text_blocks", "boxes"]
            }
        }
    };

    try {
        const geminiResponse = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
            payload
        );
        
        // A resposta da API do Gemini é uma string JSON aninhada dentro de 'text'
        const jsonString = geminiResponse.data.candidates[0].content.parts[0].text;
        const parsedResult = JSON.parse(jsonString);

        res.json(parsedResult); 

    } catch (error) {
        console.error("Erro ao chamar a API Gemini para OCR:", error.response ? error.response.data : error.message);
        res.status(500).json({ 
            error: "Falha ao processar OCR. Por favor, tente novamente.",
            details: error.response?.data || error.message
        });
    }
});

// --- Endpoint de Tradução ---
app.post('/api/translate', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: "Prompt de tradução é necessário." });
    }

    const payload = {
        contents: [{
            role: "user",
            parts: [{ text: prompt }]
        }],
        generationConfig: {
            temperature: 0.3,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048
        }
    };

try {
        const geminiResponse = await axios.post(
            // Modelo usado gemini-2.0-flash (modelo de visão/texto, mais compatível)
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
            payload 
        );

        const translatedText = geminiResponse.data.candidates[0].content.parts[0].text;
        res.json({ translatedText });

    } catch (error) {
        console.error("Erro ao chamar a API Gemini para Tradução:", error.response ? error.response.data : error.message);
        res.status(500).json({ error: "Falha ao traduzir texto. Por favor, tente novamente." });
    }
});


// --- Endpoint de Revisão (AIRelook) ---
app.post('/api/relook', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: "Prompt de revisão é necessário." });
    }

    const payload = {
        contents: [{
            role: "user",
            parts: [{ text: prompt }]
        }],
        generationConfig: {
            temperature: 0.3,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048
        }
    };
    
    try {
        const geminiResponse = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
            payload
        );

        const improvedText = geminiResponse.data.candidates[0].content.parts[0].text;
        res.json({ improvedText });

    } catch (error) {
        console.error("Erro ao chamar a API Gemini para Revisão:", error.response ? error.response.data : error.message);
        res.status(500).json({ error: "Falha ao revisar texto. Por favor, tente novamente." });
    }
});


app.listen(port, () => {
    console.log(`Servidor backend rodando em http://localhost:${port}`);
    console.log(`Acesse o sistema: http://localhost:${port}/index.html`);
    console.log("Atenção: A chave da API do Gemini está segura no backend.");
});