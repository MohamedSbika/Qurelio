/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/documents/src/documents.controller.ts":
/*!****************************************************!*\
  !*** ./apps/documents/src/documents.controller.ts ***!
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FileController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const documents_service_1 = __webpack_require__(/*! ./documents.service */ "./apps/documents/src/documents.service.ts");
let FileController = class FileController {
    fileService;
    constructor(fileService) {
        this.fileService = fileService;
    }
    parsePayload(payload) {
        return {
            ...payload,
            buffer: Buffer.from(payload.buffer.data),
        };
    }
    async uploadFile(payload) {
        const file = this.parsePayload(payload.file);
        return this.fileService.upload(file);
    }
    async getAllFiles() {
        return this.fileService.getAllFiles();
    }
    async getFileInfo(fileId) {
        return this.fileService.getFileInfo(fileId);
    }
    async downloadFile(fileId) {
        return this.fileService.download(fileId);
    }
    async updateFile(payload) {
        const file = this.parsePayload(payload.file);
        return this.fileService.update(payload.fileId, file, { id: payload.userId, firstName: payload.userName.split(' ')[0], lastName: payload.userName.split(' ').slice(1).join(' ') });
    }
    async deleteFile(fileId) {
        return this.fileService.delete(fileId);
    }
};
exports.FileController = FileController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'upload_document' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FileController.prototype, "uploadFile", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'get_all_files' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FileController.prototype, "getAllFiles", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'get_file_info' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FileController.prototype, "getFileInfo", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'download_file' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FileController.prototype, "downloadFile", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'update_file' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FileController.prototype, "updateFile", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'delete_file' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FileController.prototype, "deleteFile", null);
exports.FileController = FileController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof documents_service_1.FileService !== "undefined" && documents_service_1.FileService) === "function" ? _a : Object])
], FileController);


/***/ }),

/***/ "./apps/documents/src/documents.module.ts":
/*!************************************************!*\
  !*** ./apps/documents/src/documents.module.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FileModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const document_schema_1 = __webpack_require__(/*! ../../../libs/Schemas/document.schema */ "./libs/Schemas/document.schema.ts");
const documents_controller_1 = __webpack_require__(/*! ./documents.controller */ "./apps/documents/src/documents.controller.ts");
const documents_service_1 = __webpack_require__(/*! ./documents.service */ "./apps/documents/src/documents.service.ts");
const user_schema_1 = __webpack_require__(/*! libs/Schemas/user.schema */ "./libs/Schemas/user.schema.ts");
let FileModule = class FileModule {
};
exports.FileModule = FileModule;
exports.FileModule = FileModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: File.name, schema: document_schema_1.FileSchema },
                { name: user_schema_1.Users.name, schema: user_schema_1.UsersSchema }
            ]),
            microservices_1.ClientsModule.register([
                {
                    name: 'REPORT_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'report_queue',
                        queueOptions: { durable: true },
                    },
                },
            ]),
        ],
        controllers: [documents_controller_1.FileController],
        providers: [documents_service_1.FileService, azure_blob_service_1.AzureStorageService],
    })
], FileModule);


/***/ }),

/***/ "./apps/documents/src/documents.service.ts":
/*!*************************************************!*\
  !*** ./apps/documents/src/documents.service.ts ***!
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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var FileService_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FileService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
const uuid_1 = __webpack_require__(/*! uuid */ "uuid");
const document_schema_1 = __webpack_require__(/*! ../../../libs/Schemas/document.schema */ "./libs/Schemas/document.schema.ts");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
let FileService = FileService_1 = class FileService {
    fileModel;
    azureStorageService;
    logger = new common_1.Logger(FileService_1.name);
    constructor(fileModel, azureStorageService) {
        this.fileModel = fileModel;
        this.azureStorageService = azureStorageService;
    }
    async upload(file, standardId) {
        const uniqueBlobName = `${(0, uuid_1.v4)()}-${file.originalname}`;
        this.logger.log(`Uploading ${uniqueBlobName} to Azure...`);
        const { url, blobName } = await this.azureStorageService.uploadBuffer(uniqueBlobName, file.buffer, file.mimetype);
        const newFile = new this.fileModel({
            originalName: file.originalname,
            blobName: blobName,
            url: url,
            mimetype: file.mimetype,
            size: file.size,
            containerName: this.azureStorageService.getContainerName(),
        });
        return newFile.save();
    }
    async getAllFiles() {
        return this.fileModel
            .find()
            .populate({ path: 'updateHistory.userId', select: 'name email' })
            .populate({ path: 'lastUpdatedBy.userId', select: 'name email' })
            .exec();
    }
    async getFileInfo(id) {
        const fileDoc = await this.fileModel
            .findById(id)
            .populate({ path: 'updateHistory.userId', select: 'name email' })
            .populate({ path: 'lastUpdatedBy.userId', select: 'name email' })
            .exec();
        if (!fileDoc) {
            throw new common_1.NotFoundException(`File with ID ${id} not found.`);
        }
        return fileDoc;
    }
    async download(id) {
        this.logger.log(`Attempting to download file with ID: ${id}`);
        const fileDoc = await this.fileModel.findById(id).exec();
        if (!fileDoc) {
            this.logger.error(`File with ID ${id} not found in database.`);
            throw new common_1.NotFoundException(`File with ID ${id} not found.`);
        }
        this.logger.log(`Downloading blob: ${fileDoc.blobName} from Azure.`);
        const buffer = await this.azureStorageService.downloadToBuffer(fileDoc.blobName);
        return {
            buffer,
            mimetype: fileDoc.mimetype,
            originalName: fileDoc.originalName,
        };
    }
    async update(id, file, user) {
        const existingFile = await this.fileModel.findById(id).exec();
        if (!existingFile) {
            throw new common_1.NotFoundException(`File with ID ${id} not found.`);
        }
        this.logger.log(`Deleting old blob: ${existingFile.blobName}`);
        await this.azureStorageService.deleteFile(existingFile.blobName);
        const newBlobName = `${(0, uuid_1.v4)()}-${file.originalname}`;
        this.logger.log(`Uploading new blob: ${newBlobName}`);
        const { url, blobName } = await this.azureStorageService.uploadBuffer(newBlobName, file.buffer, file.mimetype);
        const updateRecord = {
            userId: user.id,
            userName: `${user.firstName} ${user.lastName}`,
            updatedAt: new Date(),
        };
        const updatedFile = await this.fileModel.findByIdAndUpdate(id, {
            originalName: file.originalname,
            blobName: blobName,
            url: url,
            mimetype: file.mimetype,
            size: file.size,
            lastUpdatedBy: updateRecord,
            $push: { updateHistory: updateRecord },
        }, { new: true }).exec();
        if (!updatedFile) {
            throw new common_1.NotFoundException(`File with ID ${id} not found after update.`);
        }
        return updatedFile;
    }
    async delete(id) {
        const fileDoc = await this.fileModel.findByIdAndDelete(id).exec();
        if (!fileDoc) {
            throw new common_1.NotFoundException(`File with ID ${id} not found.`);
        }
        await this.azureStorageService.deleteFile(fileDoc.blobName);
        this.logger.log(`Successfully deleted file ${fileDoc.originalName} (ID: ${id})`);
        return { message: `File ${fileDoc.originalName} deleted successfully.` };
    }
};
exports.FileService = FileService;
exports.FileService = FileService = FileService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(document_schema_1.File.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof azure_blob_service_1.AzureStorageService !== "undefined" && azure_blob_service_1.AzureStorageService) === "function" ? _b : Object])
], FileService);


/***/ }),

/***/ "./libs/Schemas/document.schema.ts":
/*!*****************************************!*\
  !*** ./libs/Schemas/document.schema.ts ***!
  \*****************************************/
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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FileSchema = exports.File = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
let UpdateRecord = class UpdateRecord {
    userId;
    userName;
    updatedAt;
};
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: 'Users', required: true }),
    __metadata("design:type", typeof (_b = typeof mongoose_2.Schema !== "undefined" && (_a = mongoose_2.Schema.Types) !== void 0 && _a.ObjectId) === "function" ? _b : Object)
], UpdateRecord.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], UpdateRecord.prototype, "userName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], UpdateRecord.prototype, "updatedAt", void 0);
UpdateRecord = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], UpdateRecord);
const UpdateRecordSchema = mongoose_1.SchemaFactory.createForClass(UpdateRecord);
let File = class File {
    originalName;
    blobName;
    url;
    mimetype;
    size;
    containerName;
    lastUpdatedBy;
    updateHistory;
};
exports.File = File;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], File.prototype, "originalName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], File.prototype, "blobName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], File.prototype, "url", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], File.prototype, "mimetype", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], File.prototype, "size", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], File.prototype, "containerName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: UpdateRecordSchema }),
    __metadata("design:type", UpdateRecord)
], File.prototype, "lastUpdatedBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [UpdateRecordSchema], default: [] }),
    __metadata("design:type", Array)
], File.prototype, "updateHistory", void 0);
exports.File = File = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], File);
exports.FileSchema = mongoose_1.SchemaFactory.createForClass(File);


/***/ }),

/***/ "./libs/Schemas/user.schema.ts":
/*!*************************************!*\
  !*** ./libs/Schemas/user.schema.ts ***!
  \*************************************/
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersSchema = exports.Users = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
let Users = class Users {
    email;
    password;
    firstName;
    lastName;
    refreshTokens;
    verified;
    resetTokens;
    role;
    isActive;
};
exports.Users = Users;
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: '' }),
    __metadata("design:type", String)
], Users.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: '' }),
    __metadata("design:type", String)
], Users.prototype, "password", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: '' }),
    __metadata("design:type", String)
], Users.prototype, "firstName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: '' }),
    __metadata("design:type", String)
], Users.prototype, "lastName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [{ type: mongoose_2.Schema.Types.ObjectId, ref: 'RefreshToken' }], default: [] }),
    __metadata("design:type", Array)
], Users.prototype, "refreshTokens", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Users.prototype, "verified", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [{ type: mongoose_2.Schema.Types.ObjectId, ref: 'ResetToken' }], default: [] }),
    __metadata("design:type", Array)
], Users.prototype, "resetTokens", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: "employee", enum: ["employee", "admin", "quality manager", "auditor", "tech manager", "top management"] }),
    __metadata("design:type", String)
], Users.prototype, "role", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Users.prototype, "isActive", void 0);
exports.Users = Users = __decorate([
    (0, mongoose_1.Schema)()
], Users);
exports.UsersSchema = mongoose_1.SchemaFactory.createForClass(Users);


/***/ }),

/***/ "./libs/database/src/database.module.ts":
/*!**********************************************!*\
  !*** ./libs/database/src/database.module.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DatabaseModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
dotenv.config();
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            mongoose_1.MongooseModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    uri: configService.get('MONGODB_URI'),
                    ssl: true,
                    retryWrites: true,
                    w: 'majority',
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        exports: [mongoose_1.MongooseModule],
    })
], DatabaseModule);


/***/ }),

/***/ "./libs/database/src/index.ts":
/*!************************************!*\
  !*** ./libs/database/src/index.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(/*! ./database.module */ "./libs/database/src/database.module.ts"), exports);


/***/ }),

/***/ "./libs/shared/azure-blob.service.ts":
/*!*******************************************!*\
  !*** ./libs/shared/azure-blob.service.ts ***!
  \*******************************************/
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
var AzureStorageService_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AzureStorageService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const storage_blob_1 = __webpack_require__(/*! @azure/storage-blob */ "@azure/storage-blob");
let AzureStorageService = AzureStorageService_1 = class AzureStorageService {
    logger = new common_1.Logger(AzureStorageService_1.name + " (Gateway)");
    containerClient;
    fixedContainerName;
    constructor() {
        const sasUrl = process.env.AZURE_STORAGE_SAS_URL;
        this.logger.log(`Attempting to initialize ContainerClient with AZURE_STORAGE_SAS_URL: ${sasUrl ? 'provided' : 'MISSING'}`);
        if (!sasUrl) {
            this.logger.error('AZURE_STORAGE_SAS_URL is not configured');
            throw new Error('AZURE_STORAGE_SAS_URL is not configured');
        }
        try {
            this.containerClient = new storage_blob_1.ContainerClient(sasUrl);
            const urlPath = new URL(sasUrl).pathname;
            this.fixedContainerName = urlPath.substring(urlPath.lastIndexOf('/') + 1);
            this.logger.log(`ContainerClient initialized for container "${this.fixedContainerName}" in AzureStorageService.`);
        }
        catch (error) {
            this.logger.error(`Error initializing ContainerClient with URL "${sasUrl}": ${error.message}`, error.stack);
            throw new Error(`Invalid SAS URL: ${error.message}`);
        }
    }
    getContainerName() {
        return this.fixedContainerName;
    }
    async uploadFile(containerName, file, metadata) {
        if (containerName !== this.fixedContainerName) {
            this.logger.warn(`Provided container "${containerName}" ignored; using fixed container "${this.fixedContainerName}".`);
            containerName = this.fixedContainerName;
        }
        this.logger.log(`Uploading file "${file.originalname}" to container "${this.fixedContainerName}"`);
        try {
            const blobName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;
            const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
            const uploadResponse = await blockBlobClient.upload(file.buffer, file.size, {
                metadata,
                blobHTTPHeaders: {
                    blobContentType: file.mimetype,
                },
            });
            this.logger.log(`File ${blobName} uploaded successfully. Status: ${uploadResponse._response.status}`);
            return {
                blobName,
                url: blockBlobClient.url,
            };
        }
        catch (error) {
            this.logger.error(`Error uploading file "${file.originalname}": ${error.message}`, error.stack);
            const azureErrorCode = error.code || (error.details ? error.details.errorCode : undefined);
            const errorMessage = azureErrorCode ? `${error.message} (Azure Code: ${azureErrorCode})` : error.message;
            throw new Error(errorMessage);
        }
    }
    async downloadToBuffer(blobName) {
        this.logger.log(`Downloading blob "${blobName}" to a buffer from container "${this.fixedContainerName}"`);
        try {
            const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
            const buffer = await blockBlobClient.downloadToBuffer();
            this.logger.log(`Successfully downloaded blob "${blobName}"`);
            return buffer;
        }
        catch (error) {
            this.logger.error(`Error downloading blob "${blobName}" to buffer: ${error.message}`, error.stack);
            throw error;
        }
    }
    async deleteFile(blobName) {
        this.logger.log(`Deleting file "${blobName}" from container "${this.fixedContainerName}"`);
        try {
            const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
            await blockBlobClient.deleteIfExists();
        }
        catch (error) {
            this.logger.error(`Error deleting file "${blobName}": ${error.message}`, error.stack);
            throw error;
        }
    }
    async uploadBuffer(fileName, buffer, mimetype) {
        this.logger.log(`Uploading buffer as blob "${fileName}"`);
        try {
            const blockBlobClient = this.containerClient.getBlockBlobClient(fileName);
            await blockBlobClient.upload(buffer, buffer.length, {
                blobHTTPHeaders: { blobContentType: mimetype },
            });
            this.logger.log(`Buffer ${fileName} uploaded successfully.`);
            return { blobName: fileName, url: blockBlobClient.url };
        }
        catch (error) {
            this.logger.error(`Error uploading buffer "${fileName}": ${error.message}`);
            throw error;
        }
    }
};
exports.AzureStorageService = AzureStorageService;
exports.AzureStorageService = AzureStorageService = AzureStorageService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AzureStorageService);


/***/ }),

/***/ "@azure/storage-blob":
/*!**************************************!*\
  !*** external "@azure/storage-blob" ***!
  \**************************************/
/***/ ((module) => {

module.exports = require("@azure/storage-blob");

/***/ }),

/***/ "@nestjs/common":
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),

/***/ "@nestjs/config":
/*!*********************************!*\
  !*** external "@nestjs/config" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/config");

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

/***/ "@nestjs/mongoose":
/*!***********************************!*\
  !*** external "@nestjs/mongoose" ***!
  \***********************************/
/***/ ((module) => {

module.exports = require("@nestjs/mongoose");

/***/ }),

/***/ "dotenv":
/*!*************************!*\
  !*** external "dotenv" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("dotenv");

/***/ }),

/***/ "mongoose":
/*!***************************!*\
  !*** external "mongoose" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("mongoose");

/***/ }),

/***/ "uuid":
/*!***********************!*\
  !*** external "uuid" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("uuid");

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
  !*** ./apps/documents/src/main.ts ***!
  \************************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
const documents_module_1 = __webpack_require__(/*! ./documents.module */ "./apps/documents/src/documents.module.ts");
dotenv.config();
async function bootstrap() {
    const app = await core_1.NestFactory.create(documents_module_1.FileModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
            queue: 'report_queue',
            noAck: false,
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
    const port = process.env.DOCUMENTS_PORT || 3005;
    await app.listen(port);
    console.log('Documentation microservice is listening on RabbitMQ');
    const logger = new common_1.Logger('Bootstrap');
    logger.log('Connecting to RabbitMQ...');
}
bootstrap();

})();

/******/ })()
;