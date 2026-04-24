const { OpenAI } = require('openai');
require('dotenv').config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const extractContractData = async (text) => {
    if (process.env.USE_MOCK_AI === 'true') {
        console.log("--- USANDO MODO MOCK (SIMULACIÓN DE IA) ---");
        return {
            supplier: "Empresa Simulada S.A.",
            amount: 1234.56,
            currency: "USD",
            dueDate: "2024-12-31"
        };
    }

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "Eres un experto en leyes. Extrae del texto los siguientes datos en formato JSON: supplier, amount (solo número), currency y dueDate (YYYY-MM-DD). Si no encuentras alguno, pon null."
                },
                {
                    role: "user",
                    content: text
                }
            ],
            response_format: { type: "json_object" }
        });
        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("Error con OpenAI:", error.message);

        if (error.status === 429) {
            console.warn("⚠️ Cuota excedida. Devolviendo datos de prueba para no bloquear el desarrollo.");
            return {
                supplier: "Empresa de Prueba (Auto-fallback)",
                amount: 999.99,
                currency: "USD",
                dueDate: "2025-01-01"
            };
        }
        throw error;
    }
};
module.exports = { extractContractData };


