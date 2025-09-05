/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/chatbot/src/chatbot.controller.ts":
/*!************************************************!*\
  !*** ./apps/chatbot/src/chatbot.controller.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ChatbotController_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChatbotController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const chatbot_service_1 = __webpack_require__(/*! ./chatbot.service */ "./apps/chatbot/src/chatbot.service.ts");
let ChatbotController = ChatbotController_1 = class ChatbotController {
    chatbotService;
    logger = new common_1.Logger(ChatbotController_1.name);
    constructor(chatbotService) {
        this.chatbotService = chatbotService;
    }
    async handleAskChatbot(data, context) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        if (!data.sessionId) {
            this.logger.error('Received request without a sessionId. Aborting.');
            channel.ack(originalMsg);
            return { answer: "Error: A session ID is required to maintain conversation context." };
        }
        this.logger.log(`Received question for session [${data.sessionId}]: "${data.question}"`);
        let answer;
        try {
            answer = await this.chatbotService.getChatResponse(data.question, data.sessionId);
            channel.ack(originalMsg);
        }
        catch (error) {
            this.logger.error(`Error processing chat request for session [${data.sessionId}]:`, error);
            channel.ack(originalMsg);
            answer = "Sorry, an error occurred while processing your request.";
        }
        return { answer };
    }
};
exports.ChatbotController = ChatbotController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'ask_chatbot' }),
    __param(0, (0, microservices_1.Payload)()),
    __param(1, (0, microservices_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_b = typeof microservices_1.RmqContext !== "undefined" && microservices_1.RmqContext) === "function" ? _b : Object]),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], ChatbotController.prototype, "handleAskChatbot", null);
exports.ChatbotController = ChatbotController = ChatbotController_1 = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof chatbot_service_1.ChatbotService !== "undefined" && chatbot_service_1.ChatbotService) === "function" ? _a : Object])
], ChatbotController);


/***/ }),

/***/ "./apps/chatbot/src/chatbot.module.ts":
/*!********************************************!*\
  !*** ./apps/chatbot/src/chatbot.module.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChatbotModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const chatbot_controller_1 = __webpack_require__(/*! ./chatbot.controller */ "./apps/chatbot/src/chatbot.controller.ts");
const chatbot_service_1 = __webpack_require__(/*! ./chatbot.service */ "./apps/chatbot/src/chatbot.service.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
let ChatbotModule = class ChatbotModule {
};
exports.ChatbotModule = ChatbotModule;
exports.ChatbotModule = ChatbotModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([
                {
                    name: 'CHATBOT_SERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'chatbot_queue',
                        queueOptions: { durable: true },
                        noAck: false,
                    },
                },
                {
                    name: 'INGESTION_SERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'ingestion_queue',
                        queueOptions: { durable: true },
                        noAck: false,
                    },
                },
            ]),
        ],
        controllers: [chatbot_controller_1.ChatbotController],
        providers: [chatbot_service_1.ChatbotService],
    })
], ChatbotModule);


/***/ }),

/***/ "./apps/chatbot/src/chatbot.service.ts":
/*!*********************************************!*\
  !*** ./apps/chatbot/src/chatbot.service.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ChatbotService_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChatbotService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const google_genai_1 = __webpack_require__(/*! @langchain/google-genai */ "@langchain/google-genai");
const google_genai_2 = __webpack_require__(/*! @langchain/google-genai */ "@langchain/google-genai");
const chroma_1 = __webpack_require__(/*! @langchain/community/vectorstores/chroma */ "@langchain/community/vectorstores/chroma");
const documents_1 = __webpack_require__(/*! @langchain/core/documents */ "@langchain/core/documents");
const runnables_1 = __webpack_require__(/*! @langchain/core/runnables */ "@langchain/core/runnables");
const output_parsers_1 = __webpack_require__(/*! @langchain/core/output_parsers */ "@langchain/core/output_parsers");
const prompts_1 = __webpack_require__(/*! @langchain/core/prompts */ "@langchain/core/prompts");
const chromadb_1 = __webpack_require__(/*! chromadb */ "chromadb");
const document_1 = __webpack_require__(/*! langchain/util/document */ "langchain/util/document");
const messages_1 = __webpack_require__(/*! @langchain/core/messages */ "@langchain/core/messages");
const chat_history_1 = __webpack_require__(/*! @langchain/core/chat_history */ "@langchain/core/chat_history");
let ChatbotService = ChatbotService_1 = class ChatbotService {
    logger = new common_1.Logger(ChatbotService_1.name);
    llm;
    embeddings;
    vectorStore;
    messageHistories = {};
    async onModuleInit() {
        this.logger.log('Initializing ChatbotService...');
        const API_KEY = process.env.GOOGLE_API_KEY;
        if (!API_KEY) {
            this.logger.error('GOOGLE_API_KEY is not set in environment variables!');
            throw new Error('GOOGLE_API_KEY is required for Google Generative AI.');
        }
        this.llm = new google_genai_2.ChatGoogleGenerativeAI({
            model: 'gemini-1.5-flash',
            apiKey: API_KEY,
            temperature: 0.7,
        });
        this.embeddings = new google_genai_1.GoogleGenerativeAIEmbeddings({
            model: 'embedding-001',
            apiKey: API_KEY,
        });
        this.vectorStore = new chroma_1.Chroma(this.embeddings, {
            url: process.env.CHROMA_DB_PATH || 'http://localhost:8000',
            collectionName: 'my_rag_free_collection',
        });
        await this.addExampleDocumentsIfNotExists();
        this.logger.log('ChatbotService initialized.');
    }
    async addExampleDocumentsIfNotExists() {
        try {
            const tempChromaClient = new chromadb_1.ChromaClient({
                path: 'http://localhost:8000',
            });
            const collection = await tempChromaClient.getOrCreateCollection({
                name: 'my_rag_free_collection',
            });
            const count = await collection.count();
            if (count === 0) {
                this.logger.log('Adding example documents to ChromaDB for the first time...');
                const docs = [
                    new documents_1.Document({
                        pageContent: "NestJS est un framework progressif Node.js pour la construction d'applications côté serveur efficaces, fiables et évolutives.",
                    }),
                    new documents_1.Document({
                        pageContent: 'RabbitMQ est un broker de messages open source qui met en œuvre le Advanced Message Queuing Protocol (AMQP) pour une communication asynchrone.',
                    }),
                    new documents_1.Document({
                        pageContent: "Un API Gateway est un point d'entrée unique qui gère l'authentification, le routage des requêtes et la composition de la réponse pour les microservices.",
                    }),
                    new documents_1.Document({
                        pageContent: 'Le RAG (Retrieval-Augmented Generation) est une technique qui permet aux modèles de langage de consulter une base de connaissances externe pour générer des réponses plus précises et contextuelles.',
                    }),
                    new documents_1.Document({
                        pageContent: 'Gemini 1.5 Flash est un modèle de langage multimodale très performant et rapide de Google AI, idéal pour les applications à faible latence.',
                    }),
                    new documents_1.Document({
                        pageContent: "Google AI Studio permet d'accéder aux modèles Gemini et de générer des clés API pour les développeurs.",
                    }),
                    new documents_1.Document({
                        pageContent: 'ChromaDB est une base de données vectorielle open-source, facile à utiliser et idéale pour le développement local et les applications gratuites.',
                    }),
                    new documents_1.Document({
                        pageContent: 'Les microservices sont une approche architecturale qui décompose une application en un ensemble de services plus petits, indépendants et faiblement couplés.',
                    }),
                ];
                await this.vectorStore.addDocuments(docs);
                this.logger.log('Example documents added.');
            }
            else {
                this.logger.log('ChromaDB collection already contains documents. Skipping example addition.');
            }
        }
        catch (error) {
            this.logger.error('Could not connect to ChromaDB or add documents, make sure it is running. Error:', error.message);
        }
    }
    async getChatResponse(question, sessionId) {
        this.logger.log(`Processing question for session [${sessionId}]: "${question}"`);
        try {
            const history = this.getHistoryForSession(sessionId);
            const questionGeneratorChain = runnables_1.RunnableSequence.from([
                prompts_1.ChatPromptTemplate.fromMessages([
                    new prompts_1.MessagesPlaceholder('chat_history'),
                    ['human', '{question}'],
                ]),
                this.llm,
                new output_parsers_1.StringOutputParser(),
            ]);
            const customRetriever = async (input) => {
                const scoreThreshold = 0.5;
                this.logger.log(`Performing similarity search with score (threshold: < ${scoreThreshold})`);
                const resultsWithScores = await this.vectorStore.similaritySearchWithScore(input.question, 4);
                this.logger.debug(`Retrieved ${resultsWithScores.length} raw results with scores.`);
                const relevantDocuments = resultsWithScores
                    .filter(([doc, score]) => score < scoreThreshold)
                    .map(([doc, score]) => doc);
                this.logger.log(`Found ${relevantDocuments.length} documents meeting the score threshold.`);
                return (0, document_1.formatDocumentsAsString)(relevantDocuments);
            };
            const ragPrompt = prompts_1.ChatPromptTemplate.fromMessages([
                [
                    'system',
                    `Using only the context provided below, answer the user's question. Be concise, direct, and helpful.
If the answer is not in the context, state that you cannot find the information in the available documents.
IMPORTANT: Always answer in the same language as the question.

Context:
{context}`,
                ],
                new prompts_1.MessagesPlaceholder('chat_history'),
                ['human', '{question}'],
            ]);
            const generalPrompt = prompts_1.ChatPromptTemplate.fromMessages([
                [
                    'system',
                    `You are a friendly and helpful assistant. Answer the user's question based on the conversation history.
IMPORTANT: Always answer in the same language as the question.`,
                ],
                new prompts_1.MessagesPlaceholder('chat_history'),
                ['human', '{question}'],
            ]);
            const fullChain = runnables_1.RunnableSequence.from([
                runnables_1.RunnablePassthrough.assign({
                    standalone_question: questionGeneratorChain,
                }),
                runnables_1.RunnablePassthrough.assign({
                    context: (input) => customRetriever({ question: input.standalone_question }),
                }),
                new runnables_1.RunnableBranch({
                    branches: [
                        [
                            new runnables_1.RunnableLambda({ func: (input) => input.context.trim() !== '' }),
                            ragPrompt.pipe(this.llm),
                        ],
                    ],
                    default: generalPrompt.pipe(this.llm),
                }),
                new output_parsers_1.StringOutputParser(),
            ]);
            const result = await fullChain.invoke({
                question: question,
                chat_history: await history.getMessages(),
            });
            await history.addMessages([
                new messages_1.HumanMessage(question),
                new messages_1.AIMessage(result),
            ]);
            this.logger.log(`Generated response for session [${sessionId}].`);
            return result;
        }
        catch (error) {
            this.logger.error(`Error during chain invocation for session [${sessionId}]:`, error.message, error.stack);
            return 'Sorry, the language model or database encountered an error. Please try again later.';
        }
    }
    getHistoryForSession(sessionId) {
        if (!this.messageHistories[sessionId]) {
            this.logger.log(`Creating new chat history for session: ${sessionId}`);
            this.messageHistories[sessionId] = new chat_history_1.InMemoryChatMessageHistory();
        }
        return this.messageHistories[sessionId];
    }
};
exports.ChatbotService = ChatbotService;
exports.ChatbotService = ChatbotService = ChatbotService_1 = __decorate([
    (0, common_1.Injectable)()
], ChatbotService);


/***/ }),

/***/ "@langchain/community/vectorstores/chroma":
/*!***********************************************************!*\
  !*** external "@langchain/community/vectorstores/chroma" ***!
  \***********************************************************/
/***/ ((module) => {

module.exports = require("@langchain/community/vectorstores/chroma");

/***/ }),

/***/ "@langchain/core/chat_history":
/*!***********************************************!*\
  !*** external "@langchain/core/chat_history" ***!
  \***********************************************/
/***/ ((module) => {

module.exports = require("@langchain/core/chat_history");

/***/ }),

/***/ "@langchain/core/documents":
/*!********************************************!*\
  !*** external "@langchain/core/documents" ***!
  \********************************************/
/***/ ((module) => {

module.exports = require("@langchain/core/documents");

/***/ }),

/***/ "@langchain/core/messages":
/*!*******************************************!*\
  !*** external "@langchain/core/messages" ***!
  \*******************************************/
/***/ ((module) => {

module.exports = require("@langchain/core/messages");

/***/ }),

/***/ "@langchain/core/output_parsers":
/*!*************************************************!*\
  !*** external "@langchain/core/output_parsers" ***!
  \*************************************************/
/***/ ((module) => {

module.exports = require("@langchain/core/output_parsers");

/***/ }),

/***/ "@langchain/core/prompts":
/*!******************************************!*\
  !*** external "@langchain/core/prompts" ***!
  \******************************************/
/***/ ((module) => {

module.exports = require("@langchain/core/prompts");

/***/ }),

/***/ "@langchain/core/runnables":
/*!********************************************!*\
  !*** external "@langchain/core/runnables" ***!
  \********************************************/
/***/ ((module) => {

module.exports = require("@langchain/core/runnables");

/***/ }),

/***/ "@langchain/google-genai":
/*!******************************************!*\
  !*** external "@langchain/google-genai" ***!
  \******************************************/
/***/ ((module) => {

module.exports = require("@langchain/google-genai");

/***/ }),

/***/ "@nestjs/common":
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),

/***/ "@nestjs/core":
/*!*******************************!*\
  !*** external "@nestjs/core" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),

/***/ "@nestjs/microservices":
/*!****************************************!*\
  !*** external "@nestjs/microservices" ***!
  \****************************************/
/***/ ((module) => {

module.exports = require("@nestjs/microservices");

/***/ }),

/***/ "chromadb":
/*!***************************!*\
  !*** external "chromadb" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("chromadb");

/***/ }),

/***/ "dotenv":
/*!*************************!*\
  !*** external "dotenv" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("dotenv");

/***/ }),

/***/ "langchain/util/document":
/*!******************************************!*\
  !*** external "langchain/util/document" ***!
  \******************************************/
/***/ ((module) => {

module.exports = require("langchain/util/document");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!**********************************!*\
  !*** ./apps/chatbot/src/main.ts ***!
  \**********************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
const chatbot_module_1 = __webpack_require__(/*! ./chatbot.module */ "./apps/chatbot/src/chatbot.module.ts");
dotenv.config();
async function bootstrap() {
    const app = await core_1.NestFactory.create(chatbot_module_1.ChatbotModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
            queue: 'chatbot_queue',
            noAck: false,
            queueOptions: {
                durable: true,
            },
        },
    });
    app.useLogger(['log', 'debug', 'error', 'warn']);
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
        whitelist: true,
        forbidNonWhitelisted: true,
    }));
    console.log(process.env.MONGO_URI);
    await app.startAllMicroservices();
    const port = process.env.CHATBOT_PORT || 3004;
    await app.listen(port);
    console.log('Chatbot microservice is listening on RabbitMQ');
    const logger = new common_1.Logger('Bootstrap');
    logger.log('Connecting to RabbitMQ...');
}
bootstrap();

})();

/******/ })()
;