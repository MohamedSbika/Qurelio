import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { Chroma } from '@langchain/community/vectorstores/chroma';
import { Document } from '@langchain/core/documents';
import {
  RunnableSequence,
  RunnablePassthrough,
  RunnableBranch,
  RunnableLambda,
} from '@langchain/core/runnables';
import { StringOutputParser } from '@langchain/core/output_parsers';
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from '@langchain/core/prompts';
import { ChromaClient } from 'chromadb';
import { formatDocumentsAsString } from 'langchain/util/document';
import { HumanMessage, AIMessage } from '@langchain/core/messages';
import { InMemoryChatMessageHistory } from '@langchain/core/chat_history';

@Injectable()
export class ChatbotService implements OnModuleInit {
  private readonly logger = new Logger(ChatbotService.name);
  private llm: ChatGoogleGenerativeAI;
  private embeddings: GoogleGenerativeAIEmbeddings;
  private vectorStore: Chroma;

  // In a production app, replace this with a persistent store like Redis or a database.
  private messageHistories: Record<string, InMemoryChatMessageHistory> = {};

  async onModuleInit() {
    this.logger.log('Initializing ChatbotService...');

    const API_KEY = process.env.GOOGLE_API_KEY;
    if (!API_KEY) {
      this.logger.error('GOOGLE_API_KEY is not set in environment variables!');
      throw new Error('GOOGLE_API_KEY is required for Google Generative AI.');
    }

    this.llm = new ChatGoogleGenerativeAI({
      model: 'gemini-1.5-flash',
      apiKey: API_KEY,
      temperature: 0.7,
    });

    this.embeddings = new GoogleGenerativeAIEmbeddings({
      model: 'embedding-001',
      apiKey: API_KEY,
    });

    this.vectorStore = new Chroma(this.embeddings, {
      url: process.env.CHROMA_DB_PATH || 'http://localhost:8000',
      collectionName: 'my_rag_free_collection',
    });

    await this.addExampleDocumentsIfNotExists();
    this.logger.log('ChatbotService initialized.');
  }

  private async addExampleDocumentsIfNotExists() {
    try {
      const tempChromaClient = new ChromaClient({
        path: 'http://localhost:8000',
      });
      const collection = await tempChromaClient.getOrCreateCollection({
        name: 'my_rag_free_collection',
      });
      const count = await collection.count();

      if (count === 0) {
        this.logger.log(
          'Adding example documents to ChromaDB for the first time...',
        );
        const docs = [
          new Document({
            pageContent:
              "NestJS est un framework progressif Node.js pour la construction d'applications côté serveur efficaces, fiables et évolutives.",
          }),
          new Document({
            pageContent:
              'RabbitMQ est un broker de messages open source qui met en œuvre le Advanced Message Queuing Protocol (AMQP) pour une communication asynchrone.',
          }),
          new Document({
            pageContent:
              "Un API Gateway est un point d'entrée unique qui gère l'authentification, le routage des requêtes et la composition de la réponse pour les microservices.",
          }),
          new Document({
            pageContent:
              'Le RAG (Retrieval-Augmented Generation) est une technique qui permet aux modèles de langage de consulter une base de connaissances externe pour générer des réponses plus précises et contextuelles.',
          }),
          new Document({
            pageContent:
              'Gemini 1.5 Flash est un modèle de langage multimodale très performant et rapide de Google AI, idéal pour les applications à faible latence.',
          }),
          new Document({
            pageContent:
              "Google AI Studio permet d'accéder aux modèles Gemini et de générer des clés API pour les développeurs.",
          }),
          new Document({
            pageContent:
              'ChromaDB est une base de données vectorielle open-source, facile à utiliser et idéale pour le développement local et les applications gratuites.',
          }),
          new Document({
            pageContent:
              'Les microservices sont une approche architecturale qui décompose une application en un ensemble de services plus petits, indépendants et faiblement couplés.',
          }),
        ];
        await this.vectorStore.addDocuments(docs);
        this.logger.log('Example documents added.');
      } else {
        this.logger.log(
          'ChromaDB collection already contains documents. Skipping example addition.',
        );
      }
    } catch (error) {
      this.logger.error(
        'Could not connect to ChromaDB or add documents, make sure it is running. Error:',
        error.message,
      );
    }
  }

async getChatResponse(
    question: string,
    sessionId: string,
  ): Promise<string> {
    this.logger.log(
      `Processing question for session [${sessionId}]: "${question}"`,
    );

    try {
      const history = this.getHistoryForSession(sessionId);

      const questionGeneratorChain = RunnableSequence.from([
        ChatPromptTemplate.fromMessages([
            new MessagesPlaceholder('chat_history'),
            ['human', '{question}'],
        ]),
        this.llm,
        new StringOutputParser(),
      ]);

      const customRetriever = async (input: { question: string }) => {
        const scoreThreshold = 0.5;
        this.logger.log(`Performing similarity search with score (threshold: < ${scoreThreshold})`);
        const resultsWithScores = await this.vectorStore.similaritySearchWithScore(
          input.question,
          4,
        );
        this.logger.debug(`Retrieved ${resultsWithScores.length} raw results with scores.`);
        const relevantDocuments = resultsWithScores
          .filter(([doc, score]) => score < scoreThreshold)
          .map(([doc, score]) => doc);
        this.logger.log(`Found ${relevantDocuments.length} documents meeting the score threshold.`);
        return formatDocumentsAsString(relevantDocuments);
      };

      const ragPrompt = ChatPromptTemplate.fromMessages([
        [
          'system',
          `Using only the context provided below, answer the user's question. Be concise, direct, and helpful.
If the answer is not in the context, state that you cannot find the information in the available documents.
IMPORTANT: Always answer in the same language as the question.

Context:
{context}`,
        ],
        new MessagesPlaceholder('chat_history'),
        ['human', '{question}'],
      ]);

      const generalPrompt = ChatPromptTemplate.fromMessages([
        [
          'system',
          `You are a friendly and helpful assistant. Answer the user's question based on the conversation history.
IMPORTANT: Always answer in the same language as the question.`,
        ],
        new MessagesPlaceholder('chat_history'),
        ['human', '{question}'],
      ]);

      const fullChain = RunnableSequence.from([
        RunnablePassthrough.assign({
          standalone_question: questionGeneratorChain,
        }),
        RunnablePassthrough.assign({
          context: (input) => customRetriever({ question: input.standalone_question }),
        }),
        // --- THIS IS THE FINAL CORRECTED SYNTAX ---
        new RunnableBranch({
          branches: [
            [
              new RunnableLambda({ func: (input: { context: string }) => input.context.trim() !== '' }),
              ragPrompt.pipe(this.llm),
            ],
          ],
          default: generalPrompt.pipe(this.llm),
        }),
        new StringOutputParser(),
      ]);

      const result = await fullChain.invoke({
        question: question,
        chat_history: await history.getMessages(),
      });

      await history.addMessages([
        new HumanMessage(question),
        new AIMessage(result),
      ]);

      this.logger.log(`Generated response for session [${sessionId}].`);
      return result;

    } catch (error) {
      this.logger.error(
        `Error during chain invocation for session [${sessionId}]:`,
        error.message,
        error.stack,
      );
      return 'Sorry, the language model or database encountered an error. Please try again later.';
    }
  } 

  private getHistoryForSession(sessionId: string): InMemoryChatMessageHistory {
    if (!this.messageHistories[sessionId]) {
      this.logger.log(`Creating new chat history for session: ${sessionId}`);
      this.messageHistories[sessionId] = new InMemoryChatMessageHistory();
    }
    return this.messageHistories[sessionId];
  }
}
