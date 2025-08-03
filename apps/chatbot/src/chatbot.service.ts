// apps/chatbot-microservice/src/chatbot.service.ts
import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
// CHANGEMENT ICI : Imports pour Google GenAI
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';

import { Chroma } from '@langchain/community/vectorstores/chroma';
import { Document } from '@langchain/core/documents';
import { RunnableSequence } from '@langchain/core/runnables';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { PromptTemplate } from '@langchain/core/prompts';
import { ChromaClient } from 'chromadb';

@Injectable()
export class ChatbotService implements OnModuleInit {
  private readonly logger = new Logger(ChatbotService.name);
  private llm: ChatGoogleGenerativeAI; // CHANGEMENT ICI
  private embeddings: GoogleGenerativeAIEmbeddings; // CHANGEMENT ICI
  private vectorStore: Chroma;
  private retriever: any;

  async onModuleInit() {
    this.logger.log('Initializing ChatbotService...');

    const API_KEY = process.env.GOOGLE_API_KEY;
    if (!API_KEY) {
      this.logger.error('GOOGLE_API_KEY is not set in environment variables!');
      throw new Error('GOOGLE_API_KEY is required for Google Generative AI.');
    }

    // Initialisation du LLM avec Gemini 1.5 Flash
    this.llm = new ChatGoogleGenerativeAI({
      model: 'gemini-1.5-flash', // Le modèle Gemini 1.5 Flash
      apiKey: API_KEY, // Votre clé API
      temperature: 0.7,
      // Vous pouvez ajuster le 'top_p', 'top_k' ici si nécessaire
    });

    // Initialisation des Embeddings avec Google Generative AI
    this.embeddings = new GoogleGenerativeAIEmbeddings({
      model: 'embedding-001', // Modèle d'embedding recommandé par Google
      apiKey: API_KEY, // Votre clé API
    });

    // Initialisation de la Base de Données Vectorielle (ChromaDB)
    const chromaClient = new ChromaClient({
      path: 'http://localhost:8000',
    });

    this.vectorStore = new Chroma(this.embeddings, {
      url: 'http://localhost:8000',
      collectionName: 'my_rag_free_collection', // Conservez le même nom de collection
    });

    this.retriever = this.vectorStore.asRetriever({
      k: 3,
    });

    await this.addExampleDocumentsIfNotExists();
    this.logger.log('ChatbotService initialized.');
  }

  // addExampleDocumentsIfNotExists reste le même, mais la mention du modèle peut être mise à jour
  private async addExampleDocumentsIfNotExists() {

      try {
          const tempChromaClient = new ChromaClient({ path: 'http://localhost:8000' });
          const collection = await tempChromaClient.getOrCreateCollection({name: 'my_rag_free_collection'});
          const count = await collection.count();

          if (count === 0) {
              this.logger.log('Adding example documents to ChromaDB for the first time...');
              const docs = [
                  new Document({ pageContent: "NestJS est un framework progressif Node.js pour la construction d'applications côté serveur efficaces, fiables et évolutives." }),
                  new Document({ pageContent: "RabbitMQ est un broker de messages open source qui met en œuvre le Advanced Message Queuing Protocol (AMQP) pour une communication asynchrone." }),
                  new Document({ pageContent: "Un API Gateway est un point d'entrée unique qui gère l'authentification, le routage des requêtes et la composition de la réponse pour les microservices." }),
                  new Document({ pageContent: "Le RAG (Retrieval-Augmented Generation) est une technique qui permet aux modèles de langage de consulter une base de connaissances externe pour générer des réponses plus précises et contextuelles." }),
                  new Document({ pageContent: "Gemini 1.5 Flash est un modèle de langage multimodale très performant et rapide de Google AI, idéal pour les applications à faible latence." }), // <-- MISE À JOUR ICI
                  new Document({ pageContent: "Google AI Studio permet d'accéder aux modèles Gemini et de générer des clés API pour les développeurs." }), // <-- NOUVELLE INFO
                  new Document({ pageContent: "ChromaDB est une base de données vectorielle open-source, facile à utiliser et idéale pour le développement local et les applications gratuites." }),
                  new Document({ pageContent: "Les microservices sont une approche architecturale qui décompose une application en un ensemble de services plus petits, indépendants et faiblement couplés." }),
              ];
              await this.vectorStore.addDocuments(docs);
              this.logger.log('Example documents added.');
          } else {
              this.logger.log('ChromaDB collection already contains documents. Skipping example addition.');
          }
      } catch (error) {
          this.logger.error('Could not connect to ChromaDB or add documents, make sure it is running. Error:', error.message);
      }
  }

  async getChatResponse(question: string, language?: string): Promise<string> {
    this.logger.log('Processing question for RAG:', question, 'Language:', language);

    try {
        const relevantDocuments = await this.retriever.invoke(question);
        const context = relevantDocuments.map(doc => doc.pageContent).join("\n\n");

        if (!context) {
            this.logger.warn('No relevant context found for question:', question);
            return "Sorry, I couldn't find relevant information in my knowledge base to answer this question. (Please ingest relevant data if not already done)";
        }

        this.logger.debug('Retrieved context: ' + context.substring(0, Math.min(context.length, 200)) + '...');

        // Force Gemini to answer in the same language as the question, regardless of context language
        const promptTemplate = PromptTemplate.fromTemplate(`
          Using only the context below, answer the question.
          If the answer is not in the context, clearly state that you cannot find it with the available information.
          Be concise, direct, and helpful.
          IMPORTANT: Always answer in the same language as the question, even if the context is in another language.

          Context:
          {context}

          Question: {question}

          Answer:
        `);

        const chain = RunnableSequence.from([
          {
            context: async (input: { question: string }) => context,
            question: (input: { question: string }) => input.question,
          },
          promptTemplate,
          this.llm,
          new StringOutputParser(),
        ]);

        const result = await chain.invoke({ question });
        this.logger.log('Generated response.');
        return result;
    } catch (error) {
        this.logger.error('Error during LLM invocation or retrieval:', error.message, error.stack);
        return "Sorry, the language model or database encountered an error. Please try again later.";
    }
  }
}