/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/ingestion/src/ingestion.controller.ts":
/*!****************************************************!*\
  !*** ./apps/ingestion/src/ingestion.controller.ts ***!
  \****************************************************/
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
var IngestionController_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IngestionController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const ingestion_service_1 = __webpack_require__(/*! ./ingestion.service */ "./apps/ingestion/src/ingestion.service.ts");
const ingest_files_dto_1 = __webpack_require__(/*! ../../../libs/dtos/ingestion/ingest-files.dto */ "./libs/dtos/ingestion/ingest-files.dto.ts");
const ingest_document_dto_1 = __webpack_require__(/*! ../../../libs/dtos/ingestion/ingest-document.dto */ "./libs/dtos/ingestion/ingest-document.dto.ts");
let IngestionController = IngestionController_1 = class IngestionController {
    ingestionService;
    logger = new common_1.Logger(IngestionController_1.name);
    constructor(ingestionService) {
        this.ingestionService = ingestionService;
    }
    async ingestDocument(payload) {
        this.logger.log('Received ingest_document command');
        return this.ingestionService.ingestDocument(payload.content, payload.metadata);
    }
    async ingestFiles(payload) {
        this.logger.log('Received ingest_files command');
        return this.ingestionService.ingestFilesFromAzure(payload.containerName, payload.blobNames, payload.metadata);
    }
    async uploadFiles({ files, payload }) {
        this.logger.log('Received upload_files command');
        return this.ingestionService.uploadFiles(files, payload.containerName, payload.metadata);
    }
    async listCollections() {
        this.logger.log('Received list_collections command');
        return this.ingestionService.listCollections();
    }
    async getCollectionContent(payload) {
        this.logger.log(`Received get_collection_content command with payload: ${JSON.stringify(payload)}`);
        return this.ingestionService.getCollectionContent(payload.collectionName, payload.limit, payload.offset);
    }
    async searchDocuments(payload) {
        this.logger.log(`Received search_documents command with query: ${payload.query}`);
        return this.ingestionService.searchDocuments(payload.query, payload.k, payload.filter);
    }
    async deleteCollectionContent(payload) {
        this.logger.log(`Received delete_collection_content command for collection: ${payload.collectionName || 'default'}`);
        return this.ingestionService.deleteCollectionContent(payload.collectionName);
    }
};
exports.IngestionController = IngestionController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'ingest_document' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof ingest_document_dto_1.IngestDocumentDto !== "undefined" && ingest_document_dto_1.IngestDocumentDto) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "ingestDocument", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'ingest_files' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof ingest_files_dto_1.IngestFilesDto !== "undefined" && ingest_files_dto_1.IngestFilesDto) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "ingestFiles", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'upload_files' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "uploadFiles", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'list_collections' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "listCollections", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'get_collection_content' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "getCollectionContent", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'search_documents' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "searchDocuments", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'delete_collection_content' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "deleteCollectionContent", null);
exports.IngestionController = IngestionController = IngestionController_1 = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof ingestion_service_1.IngestionService !== "undefined" && ingestion_service_1.IngestionService) === "function" ? _a : Object])
], IngestionController);


/***/ }),

/***/ "./apps/ingestion/src/ingestion.module.ts":
/*!************************************************!*\
  !*** ./apps/ingestion/src/ingestion.module.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IngestionModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const ingestion_controller_1 = __webpack_require__(/*! ./ingestion.controller */ "./apps/ingestion/src/ingestion.controller.ts");
const ingestion_service_1 = __webpack_require__(/*! ./ingestion.service */ "./apps/ingestion/src/ingestion.service.ts");
let IngestionModule = class IngestionModule {
};
exports.IngestionModule = IngestionModule;
exports.IngestionModule = IngestionModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([
                {
                    name: 'INGESTION_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'ingestion_queue',
                        queueOptions: { durable: true },
                    },
                },
            ]),
        ],
        controllers: [ingestion_controller_1.IngestionController],
        providers: [ingestion_service_1.IngestionService],
    })
], IngestionModule);


/***/ }),

/***/ "./apps/ingestion/src/ingestion.service.ts":
/*!*************************************************!*\
  !*** ./apps/ingestion/src/ingestion.service.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var IngestionService_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IngestionService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const chromadb_1 = __webpack_require__(/*! chromadb */ "chromadb");
const google_genai_1 = __webpack_require__(/*! @langchain/google-genai */ "@langchain/google-genai");
const chroma_1 = __webpack_require__(/*! @langchain/community/vectorstores/chroma */ "@langchain/community/vectorstores/chroma");
const text_splitter_1 = __webpack_require__(/*! langchain/text_splitter */ "langchain/text_splitter");
const documents_1 = __webpack_require__(/*! @langchain/core/documents */ "@langchain/core/documents");
const storage_blob_1 = __webpack_require__(/*! @azure/storage-blob */ "@azure/storage-blob");
const XLSX = __webpack_require__(/*! xlsx */ "xlsx");
const mammoth = __webpack_require__(/*! mammoth */ "mammoth");
const pdfParse = __webpack_require__(/*! pdf-parse */ "pdf-parse");
const path = __webpack_require__(/*! path */ "path");
const csv_parser_1 = __webpack_require__(/*! csv-parser */ "csv-parser");
const stream_1 = __webpack_require__(/*! stream */ "stream");
async function streamToBuffer(readableStream) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        readableStream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
        readableStream.on('end', () => resolve(Buffer.concat(chunks)));
        readableStream.on('error', (error) => reject(error));
    });
}
let IngestionService = IngestionService_1 = class IngestionService {
    logger = new common_1.Logger(IngestionService_1.name + " (Microservice)");
    embeddings;
    vectorStore;
    textSplitter;
    chromaClient;
    containerClient;
    fixedContainerName;
    async onModuleInit() {
        this.logger.log('Initializing IngestionService (microservice)...');
        const API_KEY = process.env.GOOGLE_API_KEY;
        if (!API_KEY) {
            this.logger.error('GOOGLE_API_KEY is not set in environment variables!');
            throw new Error('GOOGLE_API_KEY is required for Google Generative AI Embeddings.');
        }
        const AZURE_CONTAINER_SAS_URL = process.env.AZURE_STORAGE_SAS_URL;
        if (!AZURE_CONTAINER_SAS_URL) {
            this.logger.error('AZURE_STORAGE_SAS_URL is not set in environment variables!');
            throw new Error('AZURE_STORAGE_SAS_URL is required.');
        }
        try {
            this.containerClient = new storage_blob_1.ContainerClient(AZURE_CONTAINER_SAS_URL);
            const urlPath = new URL(AZURE_CONTAINER_SAS_URL).pathname;
            this.fixedContainerName = urlPath.substring(urlPath.lastIndexOf('/') + 1);
            this.logger.log(`ContainerClient initialized for fixed container "${this.fixedContainerName}".`);
        }
        catch (error) {
            this.logger.error(`Error initializing ContainerClient with URL "${AZURE_CONTAINER_SAS_URL}": ${error.message}`, error.stack);
            throw new Error(`AZURE_STORAGE_SAS_URL is invalid: ${error.message}`);
        }
        this.embeddings = new google_genai_1.GoogleGenerativeAIEmbeddings({ model: 'embedding-001', apiKey: API_KEY });
        this.chromaClient = new chromadb_1.ChromaClient({ path: process.env.CHROMA_DB_PATH || 'http://localhost:8000' });
        const collectionName = process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';
        try {
            await this.chromaClient.getOrCreateCollection({ name: collectionName });
            this.logger.log(`ChromaDB Collection "${collectionName}" ensured.`);
        }
        catch (error) {
            this.logger.error(`Error creating/getting ChromaDB collection "${collectionName}":`, error.message, error.stack);
            throw error;
        }
        this.vectorStore = new chroma_1.Chroma(this.embeddings, { url: process.env.CHROMA_DB_PATH || 'http://localhost:8000', collectionName });
        this.textSplitter = new text_splitter_1.RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 400 });
        this.logger.log('IngestionService (microservice) fully initialized.');
    }
    async uploadFiles(files, _containerNameDtoParam, metadata) {
        this.logger.log(`MS: Received ${files.length} files for processing.`);
        const structuredFiles = files.filter(file => ['enriched_iso_standards.csv', 'multilingual_qa_dataset.csv'].includes(file.originalname));
        if (structuredFiles.length > 0) {
            this.logger.log(`MS: Detected ${structuredFiles.length} structured CSV file(s). Triggering structured ingestion.`);
            return this.ingestMultipleStructuredCsvFiles(structuredFiles);
        }
        this.logger.log(`MS: Standard file detected. Proceeding with Azure upload to "${this.fixedContainerName}"`);
        const uploadedFiles = [];
        try {
            for (const file of files) {
                const safeOriginalName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
                const blobName = `${Date.now()}-${safeOriginalName}`;
                const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
                this.logger.log(`MS: Uploading ${file.originalname} as ${blobName}...`);
                await blockBlobClient.upload(file.buffer, file.size, {
                    metadata: { originalname: file.originalname, ...(metadata || {}) },
                });
                uploadedFiles.push(blobName);
            }
            this.logger.log('MS: Files uploaded to Azure. Now ingesting from Azure...');
            await this.ingestFilesFromAzure(this.fixedContainerName, uploadedFiles, metadata);
            return { success: true, uploadedFiles };
        }
        catch (error) {
            this.logger.error(`MS: Error during file upload to "${this.fixedContainerName}":`, error.message, error.stack);
            const errorMessage = error.message || 'Unknown error';
            return { success: false, uploadedFiles, error: errorMessage };
        }
    }
    async ingestMultipleStructuredCsvFiles(files) {
        const collectionName = process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';
        try {
            this.logger.log(`MS: Resetting ChromaDB collection "${collectionName}" before ingesting multiple files.`);
            await this.chromaClient.deleteCollection({ name: collectionName });
            await this.chromaClient.createCollection({ name: collectionName });
        }
        catch (error) {
            this.logger.warn(`MS: Collection reset warning: ${error.message}`);
        }
        const documentsToLoad = [];
        for (const file of files) {
            this.logger.log(`MS: Processing file: ${file.originalname}`);
            await new Promise((resolve, reject) => {
                stream_1.Readable.from(file.buffer)
                    .pipe((0, csv_parser_1.default)())
                    .on('data', (row) => {
                    const pageContent = `Standard: ${row.standard}
Clause: ${row.clause}
Content Type: ${row.content_type}
Keywords: ${row.keywords || 'N/A'}
Requirement Text: ${row.text}`;
                    const metadata = {
                        standard: row.standard,
                        clause: row.clause,
                        chapter: row.chapter,
                        contentType: row.content_type,
                        actor: row.actor || 'N/A',
                        keywords: row.keywords || 'N/A',
                        source: file.originalname,
                    };
                    documentsToLoad.push(new documents_1.Document({ pageContent, metadata }));
                })
                    .on('end', resolve)
                    .on('error', reject);
            });
        }
        if (documentsToLoad.length > 0) {
            this.logger.log(`MS: Ingesting ${documentsToLoad.length} documents from ${files.length} files into ChromaDB...`);
            await this.addDocumentsWithRetry(documentsToLoad);
            return {
                success: true,
                message: `Ingested ${documentsToLoad.length} documents from ${files.length} structured files.`,
                documentsAdded: documentsToLoad.length,
            };
        }
        else {
            return { success: false, message: 'No structured data found in provided files.' };
        }
    }
    async ingestFilesFromAzure(containerNameParam, blobNames, metadata) {
        if (containerNameParam !== this.fixedContainerName) {
            const errorMsg = `Invalid container name. This service only supports "${this.fixedContainerName}".`;
            this.logger.error(`MS: ${errorMsg}`);
            throw new Error(errorMsg);
        }
        this.logger.log(`MS: Ingesting ${blobNames.length} files from Azure container: "${this.fixedContainerName}"`);
        let ingestedCount = 0;
        const batchSize = 10;
        try {
            for (let i = 0; i < blobNames.length; i += batchSize) {
                const batch = blobNames.slice(i, i + batchSize);
                this.logger.log(`MS: Processing batch of ${batch.length} files...`);
                const downloadPromises = batch.map(async (blobName) => {
                    try {
                        const blobClient = this.containerClient.getBlobClient(blobName);
                        const downloadResponse = await blobClient.download();
                        if (!downloadResponse.readableStreamBody) {
                            this.logger.error(`MS: No readable stream for ${blobName}`);
                            return null;
                        }
                        const buffer = await streamToBuffer(downloadResponse.readableStreamBody);
                        return { blobName, buffer };
                    }
                    catch (error) {
                        this.logger.error(`MS: Error downloading ${blobName}:`, error.message);
                        return null;
                    }
                });
                const results = await Promise.all(downloadPromises);
                for (const result of results) {
                    if (!result)
                        continue;
                    try {
                        const text = await this.extractTextFromFile(result.buffer, result.blobName);
                        if (text && text.trim().length > 0) {
                            const docs = await this.textSplitter.createDocuments([text]);
                            const docsWithMetadata = docs.map((doc) => ({
                                ...doc,
                                metadata: { ...doc.metadata, ...metadata, source: result.blobName, container: this.fixedContainerName },
                            }));
                            await this.addDocumentsWithRetry(docsWithMetadata);
                            ingestedCount++;
                            this.logger.log(`MS: File ${result.blobName} ingested. ${docsWithMetadata.length} chunks added.`);
                        }
                        else {
                            this.logger.warn(`MS: No text extracted for ${result.blobName}`);
                        }
                    }
                    catch (error) {
                        this.logger.error(`MS: Error ingesting ${result.blobName}:`, error.message, error.stack);
                    }
                }
            }
            this.logger.log(`MS: Ingestion complete. ${ingestedCount}/${blobNames.length} files processed.`);
            return { success: true };
        }
        catch (error) {
            this.logger.error(`MS: Error during ingestion from "${this.fixedContainerName}":`, error.message, error.stack);
            return { success: false, error: error.message };
        }
    }
    async extractTextFromFile(buffer, fileName) {
        const extension = path.extname(fileName).toLowerCase();
        this.logger.log(`MS: Extracting text from ${fileName} (extension: ${extension})`);
        try {
            switch (extension) {
                case '.pdf':
                    const pdfData = await pdfParse(buffer);
                    let combinedText = pdfData.text || '';
                    this.logger.log(`MS: Extracted text from ${fileName} with pdf-parse. Length: ${combinedText.length}.`);
                    return combinedText.trim();
                case '.xlsx':
                case '.xls':
                    const workbook = XLSX.read(buffer, { type: 'buffer' });
                    let excelText = '';
                    workbook.SheetNames.forEach((sheetName) => {
                        const sheet = workbook.Sheets[sheetName];
                        excelText += XLSX.utils.sheet_to_txt(sheet) + '\n\n';
                    });
                    return excelText.trim();
                case '.csv':
                    const csvText = buffer.toString('utf-8');
                    const parsed = XLSX.read(csvText, { type: 'string' });
                    let csvContent = '';
                    parsed.SheetNames.forEach((sheetName) => {
                        const sheet = parsed.Sheets[sheetName];
                        csvContent += XLSX.utils.sheet_to_txt(sheet) + '\n\n';
                    });
                    return csvContent.trim();
                case '.docx':
                    const { value: docxText } = await mammoth.extractRawText({ buffer });
                    return docxText;
                case '.txt':
                    return buffer.toString('utf-8');
                default:
                    this.logger.warn(`MS: Unsupported file type for ${fileName}: ${extension}`);
                    return null;
            }
        }
        catch (error) {
            this.logger.error(`MS: Error extracting text from ${fileName}:`, error.message, error.stack);
            return null;
        }
    }
    async addDocumentsWithRetry(docs, retries = 3, delay = 1000) {
        for (let attempt = 1; attempt <= retries; attempt++) {
            try {
                await this.vectorStore.addDocuments(docs);
                return;
            }
            catch (error) {
                if (error.message.includes('429') && attempt < retries) {
                    this.logger.warn(`Rate limit hit, retrying (${attempt}/${retries}) after ${delay}ms...`);
                    await new Promise((resolve) => setTimeout(resolve, delay));
                    delay *= 2;
                }
                else {
                    throw error;
                }
            }
        }
    }
    async ingestDocument(content, metadata) {
        this.logger.log('MS: Starting direct document (text) ingestion...');
        try {
            const docs = await this.textSplitter.createDocuments([content]);
            const docsWithMetadata = docs.map((doc) => ({
                ...doc,
                metadata: { ...doc.metadata, ...metadata },
            }));
            await this.vectorStore.addDocuments(docsWithMetadata);
            this.logger.log(`MS: Document (direct text) ingested. ${docsWithMetadata.length} chunks added.`);
            return { success: true };
        }
        catch (error) {
            this.logger.error('MS: Error during direct document ingestion:', error.message, error.stack);
            return { success: false, error: error.message };
        }
    }
    async listCollections() {
        try {
            const collections = await this.chromaClient.listCollections();
            return collections;
        }
        catch (error) {
            this.logger.error('MS: Error fetching ChromaDB collections:', error.message, error.stack);
            throw error;
        }
    }
    async getCollectionContent(collectionNameParam, limit = 1000000, offset = 0) {
        const collectionName = collectionNameParam || process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';
        try {
            const collection = await this.chromaClient.getCollection({ name: collectionName });
            const results = await collection.get({ limit, offset });
            return {
                documents: results.documents,
                ids: results.ids,
                metadatas: results.metadatas,
                total: results.ids.length,
                limit,
                offset,
            };
        }
        catch (error) {
            this.logger.error(`MS: Error fetching content for ChromaDB collection "${collectionName}":`, error.message, error.stack);
            throw error;
        }
    }
    async searchDocuments(query, k = 5, filter) {
        this.logger.log(`MS: Searching documents with query "${query}", k=${k}, filter=${JSON.stringify(filter)}`);
        try {
            const results = await this.vectorStore.similaritySearch(query, k, filter);
            return results.map((doc) => ({
                content: doc.pageContent,
                metadata: doc.metadata,
                score: doc._distance,
            }));
        }
        catch (error) {
            this.logger.error(`MS: Error searching documents:`, error.message, error.stack);
            throw error;
        }
    }
    async deleteCollectionContent(collectionNameParam) {
        const collectionName = collectionNameParam || process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';
        this.logger.log(`MS: Deleting all content from ChromaDB collection "${collectionName}"`);
        try {
            await this.chromaClient.deleteCollection({ name: collectionName });
            this.logger.log(`MS: Collection "${collectionName}" deleted`);
            await this.chromaClient.createCollection({ name: collectionName });
            this.logger.log(`MS: Collection "${collectionName}" recreated`);
            return { success: true };
        }
        catch (error) {
            this.logger.error(`MS: Error deleting content from collection "${collectionName}": ${error.message}`, error.stack);
            return { success: false, error: error.message };
        }
    }
};
exports.IngestionService = IngestionService;
exports.IngestionService = IngestionService = IngestionService_1 = __decorate([
    (0, common_1.Injectable)()
], IngestionService);


/***/ }),

/***/ "./libs/dtos/ingestion/ingest-document.dto.ts":
/*!****************************************************!*\
  !*** ./libs/dtos/ingestion/ingest-document.dto.ts ***!
  \****************************************************/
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IngestDocumentDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class IngestDocumentDto {
    content;
    metadata;
}
exports.IngestDocumentDto = IngestDocumentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], IngestDocumentDto.prototype, "content", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], IngestDocumentDto.prototype, "metadata", void 0);


/***/ }),

/***/ "./libs/dtos/ingestion/ingest-files.dto.ts":
/*!*************************************************!*\
  !*** ./libs/dtos/ingestion/ingest-files.dto.ts ***!
  \*************************************************/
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IngestFilesDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class IngestFilesDto {
    containerName;
    blobNames;
    metadata;
}
exports.IngestFilesDto = IngestFilesDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], IngestFilesDto.prototype, "containerName", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsNotEmpty)({ each: true }),
    __metadata("design:type", Array)
], IngestFilesDto.prototype, "blobNames", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], IngestFilesDto.prototype, "metadata", void 0);


/***/ }),

/***/ "@azure/storage-blob":
/*!**************************************!*\
  !*** external "@azure/storage-blob" ***!
  \**************************************/
/***/ ((module) => {

module.exports = require("@azure/storage-blob");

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

/***/ "class-validator":
/*!**********************************!*\
  !*** external "class-validator" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("class-validator");

/***/ }),

/***/ "csv-parser":
/*!*****************************!*\
  !*** external "csv-parser" ***!
  \*****************************/
/***/ ((module) => {

module.exports = require("csv-parser");

/***/ }),

/***/ "dotenv":
/*!*************************!*\
  !*** external "dotenv" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("dotenv");

/***/ }),

/***/ "langchain/text_splitter":
/*!******************************************!*\
  !*** external "langchain/text_splitter" ***!
  \******************************************/
/***/ ((module) => {

module.exports = require("langchain/text_splitter");

/***/ }),

/***/ "mammoth":
/*!**************************!*\
  !*** external "mammoth" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("mammoth");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "pdf-parse":
/*!****************************!*\
  !*** external "pdf-parse" ***!
  \****************************/
/***/ ((module) => {

module.exports = require("pdf-parse");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "xlsx":
/*!***********************!*\
  !*** external "xlsx" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("xlsx");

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
/*!************************************!*\
  !*** ./apps/ingestion/src/main.ts ***!
  \************************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
const ingestion_module_1 = __webpack_require__(/*! ./ingestion.module */ "./apps/ingestion/src/ingestion.module.ts");
dotenv.config();
async function bootstrap() {
    const app = await core_1.NestFactory.create(ingestion_module_1.IngestionModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
            queue: 'ingestion_queue',
            noAck: true,
            queueOptions: {
                durable: true,
            },
            persistent: true,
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
    const port = 3007;
    await app.listen(port);
    console.log('Ingestion microservice is listening on RabbitMQ');
    const logger = new common_1.Logger('Bootstrap');
    logger.log('Connecting to RabbitMQ...');
}
bootstrap();

})();

/******/ })()
;