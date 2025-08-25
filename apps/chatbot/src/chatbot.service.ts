import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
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
  private llm: ChatGoogleGenerativeAI;
  private embeddings: GoogleGenerativeAIEmbeddings;
  private vectorStore: Chroma;
  private retriever: any; // Note: We will use vectorStore directly for score-based search

  async onModuleInit() {
    this.logger.log('Initializing ChatbotService...');

    const API_KEY = process.env.GOOGLE_API_KEY;
    if (!API_KEY) {
      this.logger.error('GOOGLE_API_KEY is not set in environment variables!');
      throw new Error('GOOGLE_API_KEY is required for Google Generative AI.');
    }

    // Initialize the LLM with Gemini 1.5 Flash
    this.llm = new ChatGoogleGenerativeAI({
      model: 'gemini-1.5-flash',
      apiKey: API_KEY,
      temperature: 0.7,
    });

    // Initialize the Embeddings with Google Generative AI
    this.embeddings = new GoogleGenerativeAIEmbeddings({
      model: 'embedding-001',
      apiKey: API_KEY,
    });

    // Initialize the Vector Database (ChromaDB)
    // As requested, 'qms-chromadb' has been replaced with 'localhost'
    this.vectorStore = new Chroma(this.embeddings, {
      url: 'http://localhost:8000',
      collectionName: 'my_rag_free_collection',
    });

    // The standard retriever is kept for potential other uses, but our main logic will bypass it
    this.retriever = this.vectorStore.asRetriever({
      k: 3,
    });

    await this.addExampleDocumentsIfNotExists();
    this.logger.log('ChatbotService initialized.');
  }

  private async addExampleDocumentsIfNotExists() {
      try {
        // As requested, 'qms-chromadb' has been replaced with 'localhost'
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
                new Document({ pageContent: "Gemini 1.5 Flash est un modèle de langage multimodale très performant et rapide de Google AI, idéal pour les applications à faible latence." }),
                new Document({ pageContent: "Google AI Studio permet d'accéder aux modèles Gemini et de générer des clés API pour les développeurs." }),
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
    this.logger.log('Processing question:', question);

    try {
      // Define a score threshold. For Chroma's default L2 distance, a lower score is better (more similar).
      // 0 is a perfect match. A value between 0.4 and 0.6 is a good starting point.
      // You may need to tune this value based on your specific data.
      const scoreThreshold = 0.5;

      // Use similaritySearchWithScore to get documents AND their relevance scores.
      const resultsWithScores = await this.vectorStore.similaritySearchWithScore(
        question,
        3, // Ask for the top 3
      );
      this.logger.debug(`Retrieved ${resultsWithScores.length} results with scores.`);

      // Filter the results by the score. This is our intelligent decision gate.
      const relevantDocuments = resultsWithScores.filter(
        ([doc, score]) => score < scoreThreshold,
      );
      this.logger.log(`Found ${relevantDocuments.length} documents meeting the score threshold of < ${scoreThreshold}.`);


      // Check if the *filtered* list is empty.
      if (relevantDocuments.length === 0) {
        // PATH B: GENERAL CONVERSATION (No sufficiently relevant documents found)
        this.logger.log('No relevant context found after filtering. Switching to general conversation mode.');

        const generalPromptTemplate = PromptTemplate.fromTemplate(`
            You are a helpful and friendly assistant. Answer the user's question.
            IMPORTANT: Always answer in the same language as the question.

            Question: {question}
            Answer:
        `);

        const generalChain = RunnableSequence.from([
            generalPromptTemplate,
            this.llm,
            new StringOutputParser(),
        ]);

        const result = await generalChain.invoke({ question });
        this.logger.log('Generated general response.');
        return result;

      } else {
        // PATH A: RAG (Sufficiently relevant documents were found)
        this.logger.log('Relevant context found. Proceeding with RAG.');
        
        const context = relevantDocuments.map(([doc, score]) => doc.pageContent).join("\n\n");
        this.logger.debug('Retrieved context: ' + context.substring(0, 200) + '...');

        const ragPromptTemplate = PromptTemplate.fromTemplate(`
            Using only the context below, answer the question.
            If the answer is not in the context, clearly state that you cannot find it with the available information.
            Be concise, direct, and helpful.
            IMPORTANT: Always answer in the same language as the question.

            Context:
            {context}

            Question: {question}
            Answer:
        `);

        const ragChain = RunnableSequence.from([
            {
                context: () => context, // We already have the context from our filtered list
                question: (input: { question: string }) => input.question,
            },
            ragPromptTemplate,
            this.llm,
            new StringOutputParser(),
        ]);

        const result = await ragChain.invoke({ question });
        this.logger.log('Generated RAG response.');
        return result;
      }

    } catch (error) {
      this.logger.error('Error during LLM invocation or retrieval:', error.message, error.stack);
      return "Sorry, the language model or database encountered an error. Please try again later.";
    }
  }
}