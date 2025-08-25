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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChatbotController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const chatbot_service_1 = __webpack_require__(/*! ./chatbot.service */ "./apps/chatbot/src/chatbot.service.ts");
let ChatbotController = class ChatbotController {
    chatbotService;
    constructor(chatbotService) {
        this.chatbotService = chatbotService;
    }
    async handleAskChatbot(data, context) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        console.log('Chatbot Microservice: Received question via RMQ:', data.question, 'Language:', data.language);
        let answer;
        try {
            answer = await this.chatbotService.getChatResponse(data.question, data.language);
            channel.ack(originalMsg);
        }
        catch (error) {
            console.error('Chatbot Microservice: Error processing chat request:', error);
            channel.ack(originalMsg);
            answer = "Désolé, une erreur est survenue lors du traitement de votre demande.";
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
exports.ChatbotController = ChatbotController = __decorate([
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
let ChatbotService = ChatbotService_1 = class ChatbotService {
    logger = new common_1.Logger(ChatbotService_1.name);
    llm;
    embeddings;
    vectorStore;
    retriever;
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
            url: 'http://localhost:8000',
            collectionName: 'my_rag_free_collection',
        });
        this.retriever = this.vectorStore.asRetriever({
            k: 3,
        });
        await this.addExampleDocumentsIfNotExists();
        this.logger.log('ChatbotService initialized.');
    }
    async addExampleDocumentsIfNotExists() {
        try {
            const tempChromaClient = new chromadb_1.ChromaClient({ path: 'http://localhost:8000' });
            const collection = await tempChromaClient.getOrCreateCollection({ name: 'my_rag_free_collection' });
            const count = await collection.count();
            if (count === 0) {
                this.logger.log('Adding example documents to ChromaDB for the first time...');
                const docs = [
                    new documents_1.Document({ pageContent: "NestJS est un framework progressif Node.js pour la construction d'applications côté serveur efficaces, fiables et évolutives." }),
                    new documents_1.Document({ pageContent: "RabbitMQ est un broker de messages open source qui met en œuvre le Advanced Message Queuing Protocol (AMQP) pour une communication asynchrone." }),
                    new documents_1.Document({ pageContent: "Un API Gateway est un point d'entrée unique qui gère l'authentification, le routage des requêtes et la composition de la réponse pour les microservices." }),
                    new documents_1.Document({ pageContent: "Le RAG (Retrieval-Augmented Generation) est une technique qui permet aux modèles de langage de consulter une base de connaissances externe pour générer des réponses plus précises et contextuelles." }),
                    new documents_1.Document({ pageContent: "Gemini 1.5 Flash est un modèle de langage multimodale très performant et rapide de Google AI, idéal pour les applications à faible latence." }),
                    new documents_1.Document({ pageContent: "Google AI Studio permet d'accéder aux modèles Gemini et de générer des clés API pour les développeurs." }),
                    new documents_1.Document({ pageContent: "ChromaDB est une base de données vectorielle open-source, facile à utiliser et idéale pour le développement local et les applications gratuites." }),
                    new documents_1.Document({ pageContent: "Les microservices sont une approche architecturale qui décompose une application en un ensemble de services plus petits, indépendants et faiblement couplés." }),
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
    async getChatResponse(question, language) {
        this.logger.log('Processing question:', question);
        try {
            const scoreThreshold = 0.5;
            const resultsWithScores = await this.vectorStore.similaritySearchWithScore(question, 3);
            this.logger.debug(`Retrieved ${resultsWithScores.length} results with scores.`);
            const relevantDocuments = resultsWithScores.filter(([doc, score]) => score < scoreThreshold);
            this.logger.log(`Found ${relevantDocuments.length} documents meeting the score threshold of < ${scoreThreshold}.`);
            if (relevantDocuments.length === 0) {
                this.logger.log('No relevant context found after filtering. Switching to general conversation mode.');
                const generalPromptTemplate = prompts_1.PromptTemplate.fromTemplate(`
            You are a helpful and friendly assistant. Answer the user's question.
            IMPORTANT: Always answer in the same language as the question.

            Question: {question}
            Answer:
        `);
                const generalChain = runnables_1.RunnableSequence.from([
                    generalPromptTemplate,
                    this.llm,
                    new output_parsers_1.StringOutputParser(),
                ]);
                const result = await generalChain.invoke({ question });
                this.logger.log('Generated general response.');
                return result;
            }
            else {
                this.logger.log('Relevant context found. Proceeding with RAG.');
                const context = relevantDocuments.map(([doc, score]) => doc.pageContent).join("\n\n");
                this.logger.debug('Retrieved context: ' + context.substring(0, 200) + '...');
                const ragPromptTemplate = prompts_1.PromptTemplate.fromTemplate(`
            Using only the context below, answer the question.
            If the answer is not in the context, clearly state that you cannot find it with the available information.
            Be concise, direct, and helpful.
            IMPORTANT: Always answer in the same language as the question.

            Context:
            {context}

            Question: {question}
            Answer:
        `);
                const ragChain = runnables_1.RunnableSequence.from([
                    {
                        context: () => context,
                        question: (input) => input.question,
                    },
                    ragPromptTemplate,
                    this.llm,
                    new output_parsers_1.StringOutputParser(),
                ]);
                const result = await ragChain.invoke({ question });
                this.logger.log('Generated RAG response.');
                return result;
            }
        }
        catch (error) {
            this.logger.error('Error during LLM invocation or retrieval:', error.message, error.stack);
            return "Sorry, the language model or database encountered an error. Please try again later.";
        }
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

/***/ "@langchain/core/documents":
/*!********************************************!*\
  !*** external "@langchain/core/documents" ***!
  \********************************************/
/***/ ((module) => {

module.exports = require("@langchain/core/documents");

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