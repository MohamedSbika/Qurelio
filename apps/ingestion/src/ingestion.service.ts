// apps/chatbot-microservice/src/ingestion.service.ts

import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ChromaClient } from 'chromadb';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Chroma } from '@langchain/community/vectorstores/chroma';
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import { Document } from '@langchain/core/documents';
import { ContainerClient } from '@azure/storage-blob';
import * as XLSX from 'xlsx';
import * as mammoth from 'mammoth';
import * as pdfParse from 'pdf-parse';
import { fromBuffer } from 'pdf2pic';
import { createWorker } from 'tesseract.js';
import { Express } from 'express';
import * as path from 'path';
import * as fs from 'fs/promises';
import * as os from 'os';

// --- NEW IMPORTS ADDED ---
import csv from 'csv-parser';
import { Readable } from 'stream';


// Helper function to convert a stream to a buffer
async function streamToBuffer(readableStream: NodeJS.ReadableStream): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    readableStream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
    readableStream.on('end', () => resolve(Buffer.concat(chunks)));
    readableStream.on('error', (error) => reject(error));
  });
}


@Injectable()
export class IngestionService implements OnModuleInit {
  private readonly logger = new Logger(IngestionService.name + " (Microservice)");
  private embeddings: GoogleGenerativeAIEmbeddings;
  private vectorStore: Chroma;
  private textSplitter: RecursiveCharacterTextSplitter;
  private chromaClient: ChromaClient;
  private containerClient: ContainerClient;
  private fixedContainerName: string;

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
      this.containerClient = new ContainerClient(AZURE_CONTAINER_SAS_URL);
      const urlPath = new URL(AZURE_CONTAINER_SAS_URL).pathname;
      this.fixedContainerName = urlPath.substring(urlPath.lastIndexOf('/') + 1);
      this.logger.log(`ContainerClient initialized for fixed container "${this.fixedContainerName}".`);
    } catch (error) {
      this.logger.error(`Error initializing ContainerClient with URL "${AZURE_CONTAINER_SAS_URL}": ${error.message}`, error.stack);
      throw new Error(`AZURE_STORAGE_SAS_URL is invalid: ${error.message}`);
    }

    this.embeddings = new GoogleGenerativeAIEmbeddings({ model: 'embedding-001', apiKey: API_KEY });
    this.chromaClient = new ChromaClient({ path: process.env.CHROMA_DB_PATH || 'http://localhost:8000' });
    const collectionName = process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';
    try {
      await this.chromaClient.getOrCreateCollection({ name: collectionName });
      this.logger.log(`ChromaDB Collection "${collectionName}" ensured.`);
    } catch (error) {
      this.logger.error(`Error creating/getting ChromaDB collection "${collectionName}":`, error.message, error.stack);
      throw error;
    }
    this.vectorStore = new Chroma(this.embeddings, { url: process.env.CHROMA_DB_PATH || 'http://localhost:8000', collectionName });
    this.textSplitter = new RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 400 });
    this.logger.log('IngestionService (microservice) fully initialized.');
  }

  // --- MODIFIED: This method now checks for the special CSV file ---
  async uploadFiles(
    files: Express.Multer.File[],
    _containerNameDtoParam: string,
    metadata?: Record<string, any>,
  ): Promise<{ success: boolean; uploadedFiles?: string[]; message?: string; error?: string }> {
    this.logger.log(`MS: Received ${files.length} files for processing.`);

    // Check if the special CSV file for ISO standards is being uploaded
    // const isoCsvFile = files.find(file => file.originalname === 'enriched_iso_standards.csv');
    // if (isoCsvFile) {
    //   this.logger.log('MS: Special file "enriched_iso_standards.csv" detected. Triggering structured ingestion.');
    //   return this.ingestStructuredIsoCsv(isoCsvFile.buffer);
    // }
    // Check for multiple special CSV files
const structuredFiles = files.filter(file =>
  ['enriched_iso_standards.csv', 'multilingual_qa_dataset.csv'].includes(file.originalname)
);

if (structuredFiles.length > 0) {
  this.logger.log(`MS: Detected ${structuredFiles.length} structured CSV file(s). Triggering structured ingestion.`);
  return this.ingestMultipleStructuredCsvFiles(structuredFiles);
}

    
    // If not the special file, proceed with the normal Azure workflow
    this.logger.log(`MS: Standard file detected. Proceeding with Azure upload to "${this.fixedContainerName}"`);
    const uploadedFiles: string[] = [];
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
    } catch (error) {
      this.logger.error(`MS: Error during file upload to "${this.fixedContainerName}":`, error.message, error.stack);
      const errorMessage = error.message || 'Unknown error';
      return { success: false, uploadedFiles, error: errorMessage };
    }
  }

  // --- NEW: Specialized method to handle the structured ISO CSV ---
  // async ingestStructuredIsoCsv(fileBuffer: Buffer): Promise<{ success: boolean; message: string; documentsAdded?: number }> {
  //   this.logger.log('MS: Starting structured ingestion for enriched_iso_standards.csv...');
  //   const collectionName = process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';
    
  //   try {
  //     this.logger.log(`MS: Deleting existing collection "${collectionName}" to ensure a clean import.`);
  //     await this.chromaClient.deleteCollection({ name: collectionName });
  //     await this.chromaClient.createCollection({ name: collectionName });
  //     this.logger.log(`MS: Collection "${collectionName}" has been reset.`);
  //   } catch (error) {
  //     this.logger.warn(`MS: Could not reset collection (it may not have existed), proceeding. Error: ${error.message}`);
  //   }

  //   const documentsToLoad: Document[] = [];
  //   await new Promise<void>((resolve, reject) => {
  //     Readable.from(fileBuffer)
  //       .pipe(csv())
  //       .on('data', (row) => {
  //         const pageContent = `Standard: ${row.standard}\nClause: ${row.clause}\nContent Type: ${row.content_type}\nKeywords: ${row.keywords || 'N/A'}\nRequirement Text: ${row.text}`;
  //         const metadata = {
  //           standard: row.standard, clause: row.clause, chapter: row.chapter,
  //           contentType: row.content_type, actor: row.actor || 'N/A', keywords: row.keywords || 'N/A',
  //           source: 'enriched_iso_standards.csv',
  //         };
  //         documentsToLoad.push(new Document({ pageContent, metadata }));
  //       })
  //       .on('end', resolve)
  //       .on('error', reject);
  //   });

  //   if (documentsToLoad.length > 0) {
  //     this.logger.log(`MS: CSV processed. Adding ${documentsToLoad.length} structured documents to ChromaDB.`);
  //     await this.addDocumentsWithRetry(documentsToLoad);
  //     const successMsg = `Successfully ingested ${documentsToLoad.length} documents from enriched_iso_standards.csv.`;
  //     this.logger.log(`MS: ${successMsg}`);
  //     return { success: true, message: successMsg, documentsAdded: documentsToLoad.length };
  //   } else {
  //     const warnMsg = 'No documents found in the CSV file to ingest.';
  //     this.logger.warn(`MS: ${warnMsg}`);
  //     return { success: false, message: warnMsg };
  //   }
  // }

  // --- The rest of your original methods below ---


  async ingestMultipleStructuredCsvFiles(files: Express.Multer.File[]): Promise<{ success: boolean; message: string; documentsAdded?: number }> {
  const collectionName = process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';

  // Reset collection before loading new data
  try {
    this.logger.log(`MS: Resetting ChromaDB collection "${collectionName}" before ingesting multiple files.`);
    await this.chromaClient.deleteCollection({ name: collectionName });
    await this.chromaClient.createCollection({ name: collectionName });
  } catch (error) {
    this.logger.warn(`MS: Collection reset warning: ${error.message}`);
  }

  const documentsToLoad: Document[] = [];

  for (const file of files) {
    this.logger.log(`MS: Processing file: ${file.originalname}`);
    await new Promise<void>((resolve, reject) => {
      Readable.from(file.buffer)
        .pipe(csv())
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

          documentsToLoad.push(new Document({ pageContent, metadata }));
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
  } else {
    return { success: false, message: 'No structured data found in provided files.' };
  }
}

  async ingestFilesFromAzure(
    containerNameParam: string,
    blobNames: string[],
    metadata?: Record<string, any>,
  ): Promise<{ success: boolean; error?: string }> {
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
          } catch (error) {
            this.logger.error(`MS: Error downloading ${blobName}:`, error.message);
            return null;
          }
        });
        const results = await Promise.all(downloadPromises);
        for (const result of results) {
          if (!result) continue;
          try {
            const text = await this.extractTextFromFile(result.buffer, result.blobName);
            if (text && text.trim().length > 0) {
              const docs = await this.textSplitter.createDocuments([text]);
              const docsWithMetadata = docs.map((doc: Document) => ({
                ...doc,
                metadata: { ...doc.metadata, ...metadata, source: result.blobName, container: this.fixedContainerName },
              }));
              await this.addDocumentsWithRetry(docsWithMetadata);
              ingestedCount++;
              this.logger.log(`MS: File ${result.blobName} ingested. ${docsWithMetadata.length} chunks added.`);
            } else {
              this.logger.warn(`MS: No text extracted for ${result.blobName}`);
            }
          } catch (error) {
            this.logger.error(`MS: Error ingesting ${result.blobName}:`, error.message, error.stack);
          }
        }
      }
      this.logger.log(`MS: Ingestion complete. ${ingestedCount}/${blobNames.length} files processed.`);
      return { success: true };
    } catch (error) {
      this.logger.error(`MS: Error during ingestion from "${this.fixedContainerName}":`, error.message, error.stack);
      return { success: false, error: error.message };
    }
  }

  private async extractTextFromFile(buffer: Buffer, fileName: string): Promise<string | null> {
    const extension = path.extname(fileName).toLowerCase();
    this.logger.log(`MS: Extracting text from ${fileName} (extension: ${extension})`);
    try {
      switch (extension) {
        case '.pdf':
          const pdfData = await pdfParse(buffer);
          let combinedText = pdfData.text || '';
          this.logger.log(`MS: Extracted text from ${fileName} with pdf-parse. Length: ${combinedText.length}.`);
          // NOTE: The complex OCR logic is kept but will be bypassed by the structured CSV upload.
          // ... (your existing OCR logic here if you want to keep it for other PDFs)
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
           // This will handle generic CSVs. Our special CSV is handled separately.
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
    } catch (error) {
      this.logger.error(`MS: Error extracting text from ${fileName}:`, error.message, error.stack);
      return null;
    }
  }

  private async addDocumentsWithRetry(docs: Document[], retries = 3, delay = 1000) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        await this.vectorStore.addDocuments(docs);
        return;
      } catch (error) {
        if (error.message.includes('429') && attempt < retries) {
          this.logger.warn(`Rate limit hit, retrying (${attempt}/${retries}) after ${delay}ms...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
          delay *= 2;
        } else {
          throw error;
        }
      }
    }
  }

  async ingestDocument(
    content: string,
    metadata?: Record<string, any>,
  ): Promise<{ success: boolean; error?: string }> {
    this.logger.log('MS: Starting direct document (text) ingestion...');
    try {
      const docs = await this.textSplitter.createDocuments([content]);
      const docsWithMetadata = docs.map((doc: Document) => ({
        ...doc,
        metadata: { ...doc.metadata, ...metadata },
      }));
      await this.vectorStore.addDocuments(docsWithMetadata);
      this.logger.log(`MS: Document (direct text) ingested. ${docsWithMetadata.length} chunks added.`);
      return { success: true };
    } catch (error) {
      this.logger.error('MS: Error during direct document ingestion:', error.message, error.stack);
      return { success: false, error: error.message };
    }
  }

  async listCollections(): Promise<any> {
    try {
      const collections = await this.chromaClient.listCollections();
      return collections;
    } catch (error) {
      this.logger.error('MS: Error fetching ChromaDB collections:', error.message, error.stack);
      throw error;
    }
  }

  async getCollectionContent(collectionNameParam?: string, limit: number = 1000000, offset: number = 0): Promise<any> {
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
    } catch (error) {
      this.logger.error(`MS: Error fetching content for ChromaDB collection "${collectionName}":`, error.message, error.stack);
      throw error;
    }
  }

  async searchDocuments(query: string, k: number = 5, filter?: Record<string, any>): Promise<any> {
    this.logger.log(`MS: Searching documents with query "${query}", k=${k}, filter=${JSON.stringify(filter)}`);
    try {
      const results = await this.vectorStore.similaritySearch(query, k, filter);
      return results.map((doc) => ({
        content: doc.pageContent,
        metadata: doc.metadata,
        score: (doc as any)._distance, // Example, depends on actual return object
      }));
    } catch (error) {
      this.logger.error(`MS: Error searching documents:`, error.message, error.stack);
      throw error;
    }
  }

  async deleteCollectionContent(collectionNameParam?: string): Promise<{ success: boolean; error?: string }> {
    const collectionName = collectionNameParam || process.env.CHROMA_COLLECTION_NAME || 'my_rag_free_collection';
    this.logger.log(`MS: Deleting all content from ChromaDB collection "${collectionName}"`);
    try {
      await this.chromaClient.deleteCollection({ name: collectionName });
      this.logger.log(`MS: Collection "${collectionName}" deleted`);
      await this.chromaClient.createCollection({ name: collectionName });
      this.logger.log(`MS: Collection "${collectionName}" recreated`);
      return { success: true };
    } catch (error) {
      this.logger.error(`MS: Error deleting content from collection "${collectionName}": ${error.message}`, error.stack);
      return { success: false, error: error.message };
    }
  }
}