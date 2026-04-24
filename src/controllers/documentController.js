const { PrismaClient } = require('@prisma/client');
const { extractContractData } = require('../services/openaiService');

const prisma = new PrismaClient();

const createDocument = async (req, res) => {
    try {
        const { content } = req.body;
        if (!content) return res.status(400).json({ error: "Falta el contenido" });

        // Llamamos a la IA
        const extractedData = await extractContractData(content);

        // Guardamos en la Base de Datos
        const newDoc = await prisma.document.create({
            data: {
                content: content,
                supplier: extractedData.supplier,
                amount: extractedData.amount,
                currency: extractedData.currency,
                dueDate: extractedData.dueDate ? new Date(extractedData.dueDate) : null,
            }
        });

        res.status(201).json(newDoc);
    } catch (error) {
        console.error("DETALLE DEL ERROR:", error);
        res.status(500).json({ error: "Error al procesar", details: error.message });
    }
};

const getDocuments = async (req, res) => {
    try {
        const docs = await prisma.document.findMany();
        res.json(docs);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener" });
    }
};

module.exports = { createDocument, getDocuments };
