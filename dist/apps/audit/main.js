/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/audit/src/article/article.controller.ts":
/*!******************************************************!*\
  !*** ./apps/audit/src/article/article.controller.ts ***!
  \******************************************************/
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ArticleController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const article_service_1 = __webpack_require__(/*! ./article.service */ "./apps/audit/src/article/article.service.ts");
const create_article_dto_1 = __webpack_require__(/*! ./dto/create-article.dto */ "./apps/audit/src/article/dto/create-article.dto.ts");
let ArticleController = class ArticleController {
    articleService;
    constructor(articleService) {
        this.articleService = articleService;
    }
    create(data) {
        console.log('Received createArticle command with data:', data);
        return this.articleService.create(data);
    }
    findAll() {
        return this.articleService.findAll();
    }
    findOne(data) {
        return this.articleService.findById(data.id);
    }
    update(data) {
        return this.articleService.update(data.id, data.updateArticleDto);
    }
    remove(id) {
        return this.articleService.remove(id);
    }
    getArticlesByChapter(data) {
        return this.articleService.findByChapter(data.chapterId);
    }
};
exports.ArticleController = ArticleController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'createArticle' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_article_dto_1.CreateArticleDto !== "undefined" && create_article_dto_1.CreateArticleDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], ArticleController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findAllArticles' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ArticleController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findOneArticle' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ArticleController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'updateArticle' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ArticleController.prototype, "update", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'removeArticle' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ArticleController.prototype, "remove", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'getArticlesByChapter' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ArticleController.prototype, "getArticlesByChapter", null);
exports.ArticleController = ArticleController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof article_service_1.ArticleService !== "undefined" && article_service_1.ArticleService) === "function" ? _a : Object])
], ArticleController);


/***/ }),

/***/ "./apps/audit/src/article/article.module.ts":
/*!**************************************************!*\
  !*** ./apps/audit/src/article/article.module.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ArticleModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const article_service_1 = __webpack_require__(/*! ./article.service */ "./apps/audit/src/article/article.service.ts");
const article_controller_1 = __webpack_require__(/*! ./article.controller */ "./apps/audit/src/article/article.controller.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const chapter_schema_1 = __webpack_require__(/*! ../chapter/schemas/chapter.schema */ "./apps/audit/src/chapter/schemas/chapter.schema.ts");
const article_schema_1 = __webpack_require__(/*! ./schemas/article.schema */ "./apps/audit/src/article/schemas/article.schema.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
let ArticleModule = class ArticleModule {
};
exports.ArticleModule = ArticleModule;
exports.ArticleModule = ArticleModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: chapter_schema_1.Chapter.name, schema: chapter_schema_1.ChapterSchema }, { name: article_schema_1.Article.name, schema: article_schema_1.ArticleSchema }]),
            microservices_1.ClientsModule.register([
                {
                    name: 'AUDIT_MICROSERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: ['amqp://localhost:5672'],
                        queue: 'article_queue',
                        queueOptions: {
                            durable: false,
                        },
                    },
                },
            ]),
        ],
        controllers: [article_controller_1.ArticleController],
        providers: [article_service_1.ArticleService],
    })
], ArticleModule);


/***/ }),

/***/ "./apps/audit/src/article/article.service.ts":
/*!***************************************************!*\
  !*** ./apps/audit/src/article/article.service.ts ***!
  \***************************************************/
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ArticleService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
const article_schema_1 = __webpack_require__(/*! ./schemas/article.schema */ "./apps/audit/src/article/schemas/article.schema.ts");
const chapter_schema_1 = __webpack_require__(/*! ../chapter/schemas/chapter.schema */ "./apps/audit/src/chapter/schemas/chapter.schema.ts");
let ArticleService = class ArticleService {
    articleModel;
    chapterModel;
    constructor(articleModel, chapterModel) {
        this.articleModel = articleModel;
        this.chapterModel = chapterModel;
    }
    async create(createDto) {
        const chapter = await this.chapterModel.findById(createDto.chapterId);
        if (!chapter) {
            throw new common_1.NotFoundException(`Chapter with ID ${createDto.chapterId} not found`);
        }
        const existingArticle = await this.articleModel.findOne({ chapter: chapter._id, num: createDto.num });
        if (existingArticle) {
            throw new common_1.BadRequestException(`Article with number ${createDto.num} already exists in this chapter`);
        }
        const article = new this.articleModel({
            num: createDto.num,
            name: createDto.name,
            chapter: chapter._id,
        });
        return article.save();
    }
    async findAll() {
        try {
            return await this.articleModel.find().exec();
        }
        catch (error) {
            throw new common_1.HttpException('Failed to fetch articles', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async findById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid article ID');
        }
        const article = await this.articleModel.findById(id).populate('chapter');
        if (!article) {
            throw new common_1.NotFoundException(`Article with ID ${id} not found`);
        }
        return article;
    }
    async update(id, updateDto) {
        const article = await this.findById(id);
        if (updateDto.chapterId) {
            const chapter = await this.chapterModel.findById(updateDto.chapterId);
            if (!chapter) {
                throw new common_1.NotFoundException(`Chapter with ID ${updateDto.chapterId} not found`);
            }
            article.chapter = chapter._id;
        }
        if (updateDto.name) {
            article.name = updateDto.name;
        }
        if (updateDto.num !== undefined) {
            article.num = updateDto.num;
        }
        return article.save();
    }
    async remove(id) {
        const filter = { _id: id };
        return this.articleModel.deleteOne(filter);
    }
    async findByChapter(chapterId) {
        if (!mongoose_2.Types.ObjectId.isValid(chapterId)) {
            throw new common_1.BadRequestException('Invalid chapter ID');
        }
        return this.articleModel
            .find({ chapter: new mongoose_2.Types.ObjectId(chapterId) })
            .populate('chapter')
            .sort({ num: 1 });
    }
};
exports.ArticleService = ArticleService;
exports.ArticleService = ArticleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(article_schema_1.Article.name)),
    __param(1, (0, mongoose_1.InjectModel)(chapter_schema_1.Chapter.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object])
], ArticleService);


/***/ }),

/***/ "./apps/audit/src/article/dto/create-article.dto.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/article/dto/create-article.dto.ts ***!
  \**********************************************************/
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
exports.CreateArticleDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class CreateArticleDto {
    num;
    name;
    chapterId;
}
exports.CreateArticleDto = CreateArticleDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CreateArticleDto.prototype, "num", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsMongoId)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateArticleDto.prototype, "chapterId", void 0);


/***/ }),

/***/ "./apps/audit/src/article/schemas/article.schema.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/article/schemas/article.schema.ts ***!
  \**********************************************************/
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
exports.ArticleSchema = exports.Article = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
let Article = class Article {
    num;
    name;
    chapter;
};
exports.Article = Article;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Article.prototype, "num", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Article.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Chapter', required: false }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], Article.prototype, "chapter", void 0);
exports.Article = Article = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Article);
exports.ArticleSchema = mongoose_1.SchemaFactory.createForClass(Article);


/***/ }),

/***/ "./apps/audit/src/audit.controller.ts":
/*!********************************************!*\
  !*** ./apps/audit/src/audit.controller.ts ***!
  \********************************************/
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
exports.AuditController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const audit_service_1 = __webpack_require__(/*! ./audit.service */ "./apps/audit/src/audit.service.ts");
let AuditController = class AuditController {
    auditService;
    constructor(auditService) {
        this.auditService = auditService;
    }
    getHello() {
        return this.auditService.getHello();
    }
};
exports.AuditController = AuditController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], AuditController.prototype, "getHello", null);
exports.AuditController = AuditController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof audit_service_1.AuditService !== "undefined" && audit_service_1.AuditService) === "function" ? _a : Object])
], AuditController);


/***/ }),

/***/ "./apps/audit/src/audit.module.ts":
/*!****************************************!*\
  !*** ./apps/audit/src/audit.module.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuditModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const audit_controller_1 = __webpack_require__(/*! ./audit.controller */ "./apps/audit/src/audit.controller.ts");
const audit_service_1 = __webpack_require__(/*! ./audit.service */ "./apps/audit/src/audit.service.ts");
const iso_standards_module_1 = __webpack_require__(/*! ./iso_standards/iso_standards.module */ "./apps/audit/src/iso_standards/iso_standards.module.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const chapter_module_1 = __webpack_require__(/*! ./chapter/chapter.module */ "./apps/audit/src/chapter/chapter.module.ts");
const article_module_1 = __webpack_require__(/*! ./article/article.module */ "./apps/audit/src/article/article.module.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const questions_module_1 = __webpack_require__(/*! ./questions/questions.module */ "./apps/audit/src/questions/questions.module.ts");
const comments_module_1 = __webpack_require__(/*! ./comments/comments.module */ "./apps/audit/src/comments/comments.module.ts");
let AuditModule = class AuditModule {
};
exports.AuditModule = AuditModule;
exports.AuditModule = AuditModule = __decorate([
    (0, common_1.Module)({
        imports: [
            iso_standards_module_1.IsoStandardsModule,
            chapter_module_1.ChapterModule,
            article_module_1.ArticleModule,
            database_1.DatabaseModule,
            questions_module_1.QuestionsModule,
            comments_module_1.CommentsModule,
            microservices_1.ClientsModule.register([
                {
                    name: 'AUDIT_MICROSERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'audit_queue',
                        queueOptions: {
                            durable: false,
                        },
                    },
                },
            ]),
        ],
        controllers: [audit_controller_1.AuditController],
        providers: [audit_service_1.AuditService],
        exports: [audit_service_1.AuditService]
    })
], AuditModule);


/***/ }),

/***/ "./apps/audit/src/audit.service.ts":
/*!*****************************************!*\
  !*** ./apps/audit/src/audit.service.ts ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuditService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let AuditService = class AuditService {
    getHello() {
        return 'Hello World!';
    }
};
exports.AuditService = AuditService;
exports.AuditService = AuditService = __decorate([
    (0, common_1.Injectable)()
], AuditService);


/***/ }),

/***/ "./apps/audit/src/chapter/chapter.controller.ts":
/*!******************************************************!*\
  !*** ./apps/audit/src/chapter/chapter.controller.ts ***!
  \******************************************************/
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChaptersController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const chapter_service_1 = __webpack_require__(/*! ./chapter.service */ "./apps/audit/src/chapter/chapter.service.ts");
const create_chapter_dto_1 = __webpack_require__(/*! ./dto/create-chapter.dto */ "./apps/audit/src/chapter/dto/create-chapter.dto.ts");
let ChaptersController = class ChaptersController {
    chapterService;
    constructor(chapterService) {
        this.chapterService = chapterService;
    }
    create(data) {
        return this.chapterService.create(data);
    }
    findAll() {
        console.log('Microservice: findAllChapters triggered');
        return this.chapterService.findAll();
    }
    findOne(data) {
        return this.chapterService.findById(data.id);
    }
    update(data) {
        return this.chapterService.update(data.id, data.updateChapterDto);
    }
    remove(id) {
        console.log('Microservice: removeChapter triggered with ID:', id);
        return this.chapterService.remove(id);
    }
    getChaptersByStandard(data) {
        return this.chapterService.findByIsoStandard(data.standardId);
    }
};
exports.ChaptersController = ChaptersController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'createChapter' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_chapter_dto_1.CreateChapterDto !== "undefined" && create_chapter_dto_1.CreateChapterDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], ChaptersController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findAllChapters' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ChaptersController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findOneChapter' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ChaptersController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'updateChapter' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ChaptersController.prototype, "update", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'removeChapter' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ChaptersController.prototype, "remove", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'getChaptersByStandard' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ChaptersController.prototype, "getChaptersByStandard", null);
exports.ChaptersController = ChaptersController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof chapter_service_1.ChapterService !== "undefined" && chapter_service_1.ChapterService) === "function" ? _a : Object])
], ChaptersController);


/***/ }),

/***/ "./apps/audit/src/chapter/chapter.module.ts":
/*!**************************************************!*\
  !*** ./apps/audit/src/chapter/chapter.module.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChapterModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const chapter_schema_1 = __webpack_require__(/*! ./schemas/chapter.schema */ "./apps/audit/src/chapter/schemas/chapter.schema.ts");
const chapter_controller_1 = __webpack_require__(/*! ./chapter.controller */ "./apps/audit/src/chapter/chapter.controller.ts");
const chapter_service_1 = __webpack_require__(/*! ./chapter.service */ "./apps/audit/src/chapter/chapter.service.ts");
const iso_standard_schema_1 = __webpack_require__(/*! ../iso_standards/schemas/iso_standard.schema */ "./apps/audit/src/iso_standards/schemas/iso_standard.schema.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
let ChapterModule = class ChapterModule {
};
exports.ChapterModule = ChapterModule;
exports.ChapterModule = ChapterModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: chapter_schema_1.Chapter.name, schema: chapter_schema_1.ChapterSchema }, { name: iso_standard_schema_1.IsoStandard.name, schema: iso_standard_schema_1.IsoStandardSchema }]),
            microservices_1.ClientsModule.register([
                {
                    name: 'AUDIT_MICROSERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: ['amqp://localhost:5672'],
                        queue: 'audit_queue',
                        queueOptions: {
                            durable: false,
                        },
                    },
                },
            ]),
        ],
        controllers: [chapter_controller_1.ChaptersController],
        providers: [chapter_service_1.ChapterService],
        exports: [chapter_service_1.ChapterService],
    })
], ChapterModule);


/***/ }),

/***/ "./apps/audit/src/chapter/chapter.service.ts":
/*!***************************************************!*\
  !*** ./apps/audit/src/chapter/chapter.service.ts ***!
  \***************************************************/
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChapterService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
const chapter_schema_1 = __webpack_require__(/*! ./schemas/chapter.schema */ "./apps/audit/src/chapter/schemas/chapter.schema.ts");
const iso_standard_schema_1 = __webpack_require__(/*! ../iso_standards/schemas/iso_standard.schema */ "./apps/audit/src/iso_standards/schemas/iso_standard.schema.ts");
let ChapterService = class ChapterService {
    chapterModel;
    isoStandardModel;
    constructor(chapterModel, isoStandardModel) {
        this.chapterModel = chapterModel;
        this.isoStandardModel = isoStandardModel;
    }
    async create(createDto) {
        const isoStandardId = String(createDto.isoStandardId);
        if (!mongoose_2.Types.ObjectId.isValid(isoStandardId)) {
            throw new common_1.BadRequestException('Invalid ISO Standard ID format');
        }
        const isoStandard = await this.isoStandardModel.findById(isoStandardId);
        if (!isoStandard) {
            throw new common_1.NotFoundException(`IsoStandard with ID ${isoStandardId} not found`);
        }
        const existingChapter = await this.chapterModel.findOne({ isoStandard: isoStandard._id, num: createDto.num });
        if (existingChapter) {
            throw new common_1.BadRequestException(`chapter with number ${createDto.num} already exists in this standard`);
        }
        const newChapter = new this.chapterModel({
            num: createDto.num,
            name: createDto.name,
            isoStandard: isoStandard._id,
        });
        return newChapter.save();
    }
    async findAll() {
        console.log('Service: Fetching all chapters...');
        try {
            const chapters = await this.chapterModel.find()
                .populate('isoStandard')
                .lean()
                .exec();
            console.log('Service: Found chapters:', chapters);
            return chapters;
        }
        catch (error) {
            console.error('Service: Error fetching chapters:', error);
            throw error;
        }
    }
    async findById(id) {
        console.log('Finding chapter by ID:', id);
        if (!(0, mongoose_2.isValidObjectId)(id)) {
            throw new common_1.BadRequestException('Invalid Chapter ID format');
        }
        const chapter = await this.chapterModel.findById(id).exec();
        if (!chapter) {
            throw new common_1.NotFoundException(`Chapter with ID ${id} not found`);
        }
        return chapter;
    }
    async update(id, updateDto) {
        const chapter = await this.findById(id);
        if (updateDto.isoStandardId) {
            if (!mongoose_2.Types.ObjectId.isValid(updateDto.isoStandardId)) {
                throw new common_1.BadRequestException('Invalid ISO Standard ID format');
            }
            const isoStandard = await this.isoStandardModel.findById(updateDto.isoStandardId);
            if (!isoStandard) {
                throw new common_1.NotFoundException(`IsoStandard with ID ${updateDto.isoStandardId} not found`);
            }
            chapter.isoStandard = isoStandard._id;
        }
        if (updateDto.name !== undefined) {
            chapter.name = updateDto.name;
        }
        if (updateDto.num !== undefined) {
            chapter.num = updateDto.num;
        }
        const updatedChapter = await this.chapterModel.findByIdAndUpdate(chapter._id, chapter, { new: true });
        if (!updatedChapter) {
            throw new common_1.NotFoundException(`Chapter with ID ${chapter._id} not found after update`);
        }
        return updatedChapter;
    }
    async remove(id) {
        const filter = { _id: id };
        return this.chapterModel.deleteOne(filter);
    }
    async findByIsoStandard(isoStandardId) {
        if (!(0, mongoose_2.isValidObjectId)(isoStandardId)) {
            throw new common_1.BadRequestException('Invalid ISO Standard ID format');
        }
        return this.chapterModel.find({
            isoStandard: new mongoose_2.Types.ObjectId(isoStandardId),
        }).exec();
    }
};
exports.ChapterService = ChapterService;
exports.ChapterService = ChapterService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(chapter_schema_1.Chapter.name)),
    __param(1, (0, mongoose_1.InjectModel)(iso_standard_schema_1.IsoStandard.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object])
], ChapterService);


/***/ }),

/***/ "./apps/audit/src/chapter/dto/create-chapter.dto.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/chapter/dto/create-chapter.dto.ts ***!
  \**********************************************************/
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
exports.CreateChapterDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class CreateChapterDto {
    num;
    name;
    isoStandardId;
}
exports.CreateChapterDto = CreateChapterDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CreateChapterDto.prototype, "num", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateChapterDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsMongoId)(),
    __metadata("design:type", String)
], CreateChapterDto.prototype, "isoStandardId", void 0);


/***/ }),

/***/ "./apps/audit/src/chapter/schemas/chapter.schema.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/chapter/schemas/chapter.schema.ts ***!
  \**********************************************************/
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
exports.ChapterSchema = exports.Chapter = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
let Chapter = class Chapter {
    num;
    name;
    isoStandard;
};
exports.Chapter = Chapter;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Chapter.prototype, "num", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Chapter.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'IsoStandard', required: false }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], Chapter.prototype, "isoStandard", void 0);
exports.Chapter = Chapter = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Chapter);
exports.ChapterSchema = mongoose_1.SchemaFactory.createForClass(Chapter);


/***/ }),

/***/ "./apps/audit/src/comments/comments.controller.ts":
/*!********************************************************!*\
  !*** ./apps/audit/src/comments/comments.controller.ts ***!
  \********************************************************/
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommentsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const comments_service_1 = __webpack_require__(/*! ./comments.service */ "./apps/audit/src/comments/comments.service.ts");
const create_comment_dto_1 = __webpack_require__(/*! ./dto/create-comment.dto */ "./apps/audit/src/comments/dto/create-comment.dto.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
let CommentsController = class CommentsController {
    commentsService;
    constructor(commentsService) {
        this.commentsService = commentsService;
    }
    create(createCommentDto) {
        return this.commentsService.create(createCommentDto);
    }
    async findAll() {
        return this.commentsService.findAll();
    }
    findOne(id) {
        return this.commentsService.findOne(id);
    }
    update({ id, updateCommentDto }) {
        return this.commentsService.update(id, updateCommentDto);
    }
    remove(id) {
        return this.commentsService.remove(id);
    }
};
exports.CommentsController = CommentsController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'createComment' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_comment_dto_1.CreateCommentDto !== "undefined" && create_comment_dto_1.CreateCommentDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findAllComments' }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findOneComment' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'updateComment' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "update", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'removeComment' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "remove", null);
exports.CommentsController = CommentsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof comments_service_1.CommentsService !== "undefined" && comments_service_1.CommentsService) === "function" ? _a : Object])
], CommentsController);


/***/ }),

/***/ "./apps/audit/src/comments/comments.module.ts":
/*!****************************************************!*\
  !*** ./apps/audit/src/comments/comments.module.ts ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommentsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const comments_service_1 = __webpack_require__(/*! ./comments.service */ "./apps/audit/src/comments/comments.service.ts");
const comments_controller_1 = __webpack_require__(/*! ./comments.controller */ "./apps/audit/src/comments/comments.controller.ts");
const comment_schema_1 = __webpack_require__(/*! ./shemas/comment.schema */ "./apps/audit/src/comments/shemas/comment.schema.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
let CommentsModule = class CommentsModule {
};
exports.CommentsModule = CommentsModule;
exports.CommentsModule = CommentsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: comment_schema_1.Comment.name, schema: comment_schema_1.CommentSchema }]),
            microservices_1.ClientsModule.register([
                {
                    name: 'AUDIT_MICROSERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: ['amqp://localhost:5672'],
                        queue: 'audit_queue',
                        queueOptions: {
                            durable: false,
                        },
                    },
                },
            ]),
        ],
        controllers: [comments_controller_1.CommentsController],
        providers: [comments_service_1.CommentsService],
    })
], CommentsModule);


/***/ }),

/***/ "./apps/audit/src/comments/comments.service.ts":
/*!*****************************************************!*\
  !*** ./apps/audit/src/comments/comments.service.ts ***!
  \*****************************************************/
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
exports.CommentsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
const comment_schema_1 = __webpack_require__(/*! ./shemas/comment.schema */ "./apps/audit/src/comments/shemas/comment.schema.ts");
let CommentsService = class CommentsService {
    commentModel;
    constructor(commentModel) {
        this.commentModel = commentModel;
    }
    async create(createCommentDto) {
        const created = new this.commentModel(createCommentDto);
        return created.save();
    }
    async findAll() {
        return this.commentModel.find().sort({ createdAt: -1 }).exec();
    }
    async findOne(id) {
        return this.commentModel.findById(id).exec();
    }
    async update(id, updateCommentDto) {
        return this.commentModel.findByIdAndUpdate(id, updateCommentDto, { new: true }).exec();
    }
    async remove(id) {
        return this.commentModel.findByIdAndDelete(id).exec();
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(comment_schema_1.Comment.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], CommentsService);


/***/ }),

/***/ "./apps/audit/src/comments/dto/create-comment.dto.ts":
/*!***********************************************************!*\
  !*** ./apps/audit/src/comments/dto/create-comment.dto.ts ***!
  \***********************************************************/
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
exports.CreateCommentDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class CreateCommentDto {
    text;
    author;
    relatedTo;
}
exports.CreateCommentDto = CreateCommentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "text", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "author", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "relatedTo", void 0);


/***/ }),

/***/ "./apps/audit/src/comments/shemas/comment.schema.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/comments/shemas/comment.schema.ts ***!
  \**********************************************************/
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
exports.CommentSchema = exports.Comment = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
let Comment = class Comment {
    text;
    author;
    relatedTo;
};
exports.Comment = Comment;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Comment.prototype, "text", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Comment.prototype, "author", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Comment.prototype, "relatedTo", void 0);
exports.Comment = Comment = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: true,
    })
], Comment);
exports.CommentSchema = mongoose_1.SchemaFactory.createForClass(Comment);


/***/ }),

/***/ "./apps/audit/src/iso_standards/dto/create-iso_standard.dto.ts":
/*!*********************************************************************!*\
  !*** ./apps/audit/src/iso_standards/dto/create-iso_standard.dto.ts ***!
  \*********************************************************************/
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
exports.CreateIsoStandardDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class CreateIsoStandardDto {
    name;
    description;
    version;
    category;
    requirements;
}
exports.CreateIsoStandardDto = CreateIsoStandardDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIsoStandardDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIsoStandardDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIsoStandardDto.prototype, "version", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateIsoStandardDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Array)
], CreateIsoStandardDto.prototype, "requirements", void 0);


/***/ }),

/***/ "./apps/audit/src/iso_standards/iso_standards.controller.ts":
/*!******************************************************************!*\
  !*** ./apps/audit/src/iso_standards/iso_standards.controller.ts ***!
  \******************************************************************/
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
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IsoStandardsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const iso_standards_service_1 = __webpack_require__(/*! ./iso_standards.service */ "./apps/audit/src/iso_standards/iso_standards.service.ts");
const create_iso_standard_dto_1 = __webpack_require__(/*! ./dto/create-iso_standard.dto */ "./apps/audit/src/iso_standards/dto/create-iso_standard.dto.ts");
let IsoStandardsController = class IsoStandardsController {
    isoStandardsService;
    constructor(isoStandardsService) {
        this.isoStandardsService = isoStandardsService;
    }
    create(createIsoStandardDto) {
        return this.isoStandardsService.create(createIsoStandardDto);
    }
    findAll() {
        return this.isoStandardsService.findAll();
    }
    findOne(payload) {
        return this.isoStandardsService.findOne(payload.id);
    }
    update(payload) {
        return this.isoStandardsService.update(payload.id, payload.updateIsoStandardDto);
    }
    async remove(payload) {
        await this.isoStandardsService.remove(payload.id);
        return { success: true };
    }
};
exports.IsoStandardsController = IsoStandardsController;
__decorate([
    (0, microservices_1.MessagePattern)('iso.create'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_iso_standard_dto_1.CreateIsoStandardDto !== "undefined" && create_iso_standard_dto_1.CreateIsoStandardDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], IsoStandardsController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'iso.findAll' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], IsoStandardsController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'iso.findOne' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], IsoStandardsController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'iso.update' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", typeof (_d = typeof Promise !== "undefined" && Promise) === "function" ? _d : Object)
], IsoStandardsController.prototype, "update", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'iso.remove' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", typeof (_e = typeof Promise !== "undefined" && Promise) === "function" ? _e : Object)
], IsoStandardsController.prototype, "remove", null);
exports.IsoStandardsController = IsoStandardsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof iso_standards_service_1.IsoStandardsService !== "undefined" && iso_standards_service_1.IsoStandardsService) === "function" ? _a : Object])
], IsoStandardsController);


/***/ }),

/***/ "./apps/audit/src/iso_standards/iso_standards.module.ts":
/*!**************************************************************!*\
  !*** ./apps/audit/src/iso_standards/iso_standards.module.ts ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IsoStandardsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const iso_standards_service_1 = __webpack_require__(/*! ./iso_standards.service */ "./apps/audit/src/iso_standards/iso_standards.service.ts");
const iso_standards_controller_1 = __webpack_require__(/*! ./iso_standards.controller */ "./apps/audit/src/iso_standards/iso_standards.controller.ts");
const iso_standard_schema_1 = __webpack_require__(/*! ./schemas/iso_standard.schema */ "./apps/audit/src/iso_standards/schemas/iso_standard.schema.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
let IsoStandardsModule = class IsoStandardsModule {
};
exports.IsoStandardsModule = IsoStandardsModule;
exports.IsoStandardsModule = IsoStandardsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: iso_standard_schema_1.IsoStandard.name, schema: iso_standard_schema_1.IsoStandardSchema }]),
            microservices_1.ClientsModule.register([
                {
                    name: 'AUDIT_MICROSERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: ['amqp://localhost:5672'],
                        queue: 'audit_queue',
                        queueOptions: {
                            durable: false,
                        },
                    },
                },
            ]),
        ],
        controllers: [iso_standards_controller_1.IsoStandardsController],
        providers: [iso_standards_service_1.IsoStandardsService],
        exports: [iso_standards_service_1.IsoStandardsService],
    })
], IsoStandardsModule);


/***/ }),

/***/ "./apps/audit/src/iso_standards/iso_standards.service.ts":
/*!***************************************************************!*\
  !*** ./apps/audit/src/iso_standards/iso_standards.service.ts ***!
  \***************************************************************/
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
exports.IsoStandardsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const iso_standard_schema_1 = __webpack_require__(/*! ./schemas/iso_standard.schema */ "./apps/audit/src/iso_standards/schemas/iso_standard.schema.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
let IsoStandardsService = class IsoStandardsService {
    isoModel;
    constructor(isoModel) {
        this.isoModel = isoModel;
    }
    async create(createIsoStandardDto) {
        const newIso = new this.isoModel(createIsoStandardDto);
        return newIso.save();
    }
    async findAll() {
        return this.isoModel.find().exec();
    }
    async findOne(id) {
        if (!(0, mongoose_2.isValidObjectId)(id)) {
            throw new common_1.BadRequestException(`Invalid ID format: ${id}`);
        }
        const iso = await this.isoModel.findById(id).exec();
        if (!iso) {
            throw new common_1.NotFoundException(`ISO Standard with id ${id} not found`);
        }
        return iso;
    }
    async update(id, updateIsoStandardDto) {
        const updated = await this.isoModel.findByIdAndUpdate(id, updateIsoStandardDto, {
            new: true,
            runValidators: true,
        }).exec();
        if (!updated) {
            throw new common_1.NotFoundException(`ISO Standard with id ${id} not found`);
        }
        return updated;
    }
    async remove(id) {
        if (!(0, mongoose_2.isValidObjectId)(id)) {
            throw new common_1.BadRequestException(`Invalid ID format: ${id}`);
        }
        const deleted = await this.isoModel.findByIdAndDelete(id).exec();
        if (!deleted) {
            throw new common_1.NotFoundException(`ISO Standard with id ${id} not found`);
        }
    }
};
exports.IsoStandardsService = IsoStandardsService;
exports.IsoStandardsService = IsoStandardsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(iso_standard_schema_1.IsoStandard.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], IsoStandardsService);


/***/ }),

/***/ "./apps/audit/src/iso_standards/schemas/iso_standard.schema.ts":
/*!*********************************************************************!*\
  !*** ./apps/audit/src/iso_standards/schemas/iso_standard.schema.ts ***!
  \*********************************************************************/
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
exports.IsoStandardSchema = exports.IsoStandard = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
let IsoStandard = class IsoStandard {
    name;
    description;
    version;
    category;
    requirements;
};
exports.IsoStandard = IsoStandard;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], IsoStandard.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], IsoStandard.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], IsoStandard.prototype, "version", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], IsoStandard.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String] }),
    __metadata("design:type", Array)
], IsoStandard.prototype, "requirements", void 0);
exports.IsoStandard = IsoStandard = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], IsoStandard);
exports.IsoStandardSchema = mongoose_1.SchemaFactory.createForClass(IsoStandard);


/***/ }),

/***/ "./apps/audit/src/questions/dto/create-question.dto.ts":
/*!*************************************************************!*\
  !*** ./apps/audit/src/questions/dto/create-question.dto.ts ***!
  \*************************************************************/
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateQuestionDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const question_schema_1 = __webpack_require__(/*! ../schemas/question.schema */ "./apps/audit/src/questions/schemas/question.schema.ts");
const mongoose_1 = __webpack_require__(/*! mongoose */ "mongoose");
class CreateQuestionDto {
    number;
    qst;
    evaluation;
    observation;
    note;
    articleId;
}
exports.CreateQuestionDto = CreateQuestionDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CreateQuestionDto.prototype, "number", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateQuestionDto.prototype, "qst", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)(question_schema_1.EvaluationStatus),
    __metadata("design:type", typeof (_a = typeof question_schema_1.EvaluationStatus !== "undefined" && question_schema_1.EvaluationStatus) === "function" ? _a : Object)
], CreateQuestionDto.prototype, "evaluation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateQuestionDto.prototype, "observation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateQuestionDto.prototype, "note", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", typeof (_b = typeof mongoose_1.Types !== "undefined" && mongoose_1.Types.ObjectId) === "function" ? _b : Object)
], CreateQuestionDto.prototype, "articleId", void 0);


/***/ }),

/***/ "./apps/audit/src/questions/questions.controller.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/questions/questions.controller.ts ***!
  \**********************************************************/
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
exports.QuestionsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const questions_service_1 = __webpack_require__(/*! ./questions.service */ "./apps/audit/src/questions/questions.service.ts");
const create_question_dto_1 = __webpack_require__(/*! ./dto/create-question.dto */ "./apps/audit/src/questions/dto/create-question.dto.ts");
let QuestionsController = class QuestionsController {
    questionsService;
    constructor(questionsService) {
        this.questionsService = questionsService;
    }
    async create(createQuestionDto, context) {
        const channel = context.getChannelRef();
        const originalMessage = context.getMessage();
        try {
            console.log('Received createQuestion command with data:', createQuestionDto);
            const result = await this.questionsService.create(createQuestionDto);
            channel.ack(originalMessage);
            return result;
        }
        catch (error) {
            console.error('Error processing createQuestion command:', error);
            channel.nack(originalMessage, false, false);
            throw error;
        }
    }
    findAll() {
        return this.questionsService.findAll();
    }
    findOne(data) {
        console.log('Received findOneQuestion command with ID:', data.id);
        return this.questionsService.findById({ id: data.id });
    }
    findQuestionsByArticle(data) {
        return this.questionsService.findByArticle(data.articleId);
    }
    update(payload) {
        const { id, updateQuestionDto } = payload;
        return this.questionsService.update(id, updateQuestionDto);
    }
    remove(id) {
        return this.questionsService.remove(id);
    }
};
exports.QuestionsController = QuestionsController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'createQuestion' }),
    __param(0, (0, microservices_1.Payload)()),
    __param(1, (0, microservices_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_question_dto_1.CreateQuestionDto !== "undefined" && create_question_dto_1.CreateQuestionDto) === "function" ? _b : Object, typeof (_c = typeof microservices_1.RmqContext !== "undefined" && microservices_1.RmqContext) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], QuestionsController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findAllQuestions' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QuestionsController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'findOneQuestion' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], QuestionsController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'getQuestionsByArticle' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], QuestionsController.prototype, "findQuestionsByArticle", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'updateQuestion' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], QuestionsController.prototype, "update", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'removeQuestion' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], QuestionsController.prototype, "remove", null);
exports.QuestionsController = QuestionsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof questions_service_1.QuestionsService !== "undefined" && questions_service_1.QuestionsService) === "function" ? _a : Object])
], QuestionsController);


/***/ }),

/***/ "./apps/audit/src/questions/questions.module.ts":
/*!******************************************************!*\
  !*** ./apps/audit/src/questions/questions.module.ts ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.QuestionsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const questions_service_1 = __webpack_require__(/*! ./questions.service */ "./apps/audit/src/questions/questions.service.ts");
const questions_controller_1 = __webpack_require__(/*! ./questions.controller */ "./apps/audit/src/questions/questions.controller.ts");
const database_module_1 = __webpack_require__(/*! database/database/database.module */ "./libs/database/src/database.module.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const question_schema_1 = __webpack_require__(/*! ./schemas/question.schema */ "./apps/audit/src/questions/schemas/question.schema.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const article_schema_1 = __webpack_require__(/*! ../article/schemas/article.schema */ "./apps/audit/src/article/schemas/article.schema.ts");
const chapter_schema_1 = __webpack_require__(/*! ../chapter/schemas/chapter.schema */ "./apps/audit/src/chapter/schemas/chapter.schema.ts");
const iso_standard_schema_1 = __webpack_require__(/*! ../iso_standards/schemas/iso_standard.schema */ "./apps/audit/src/iso_standards/schemas/iso_standard.schema.ts");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
let QuestionsModule = class QuestionsModule {
};
exports.QuestionsModule = QuestionsModule;
exports.QuestionsModule = QuestionsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_module_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: question_schema_1.Question.name, schema: question_schema_1.QuestionSchema }, { name: article_schema_1.Article.name, schema: article_schema_1.ArticleSchema },
                { name: chapter_schema_1.Chapter.name, schema: chapter_schema_1.ChapterSchema }, { name: iso_standard_schema_1.IsoStandard.name, schema: iso_standard_schema_1.IsoStandardSchema }]),
            microservices_1.ClientsModule.register([
                {
                    name: 'AUDIT_MICROSERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: ['amqp://localhost:5672'],
                        queue: 'audit_queue',
                        queueOptions: {
                            durable: false,
                        },
                    },
                },
            ]),
        ],
        controllers: [questions_controller_1.QuestionsController],
        providers: [questions_service_1.QuestionsService, azure_blob_service_1.AzureStorageService],
    })
], QuestionsModule);


/***/ }),

/***/ "./apps/audit/src/questions/questions.service.ts":
/*!*******************************************************!*\
  !*** ./apps/audit/src/questions/questions.service.ts ***!
  \*******************************************************/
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
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.QuestionsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const question_schema_1 = __webpack_require__(/*! ./schemas/question.schema */ "./apps/audit/src/questions/schemas/question.schema.ts");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
let QuestionsService = class QuestionsService {
    questionModel;
    chapterModel;
    isoStandardModel;
    articleModel;
    azureBlobService;
    configService;
    constructor(questionModel, chapterModel, isoStandardModel, articleModel, azureBlobService, configService) {
        this.questionModel = questionModel;
        this.chapterModel = chapterModel;
        this.isoStandardModel = isoStandardModel;
        this.articleModel = articleModel;
        this.azureBlobService = azureBlobService;
        this.configService = configService;
    }
    async create(createQuestionDto) {
        const note = this.calculateNote(createQuestionDto.evaluation);
        const createdQuestion = new this.questionModel({
            number: createQuestionDto.number,
            qst: createQuestionDto.qst,
            evaluation: createQuestionDto.evaluation,
            observation: createQuestionDto.observation,
            article: createQuestionDto.articleId,
            note: note,
        });
        return createdQuestion.save();
    }
    calculateNote(evaluation) {
        switch (evaluation) {
            case question_schema_1.EvaluationStatus.NON_COMPLIANT:
                return 0;
            case question_schema_1.EvaluationStatus.PARTIALLY_COMPLIANT:
                return 45;
            case question_schema_1.EvaluationStatus.MOSTLY_COMPLIANT:
                return 75;
            case question_schema_1.EvaluationStatus.FULLY_COMPLIANT:
                return 100;
            case question_schema_1.EvaluationStatus.NON_APPLICABLE:
                return 0;
            default:
                return 0;
        }
    }
    async findAll() {
        try {
            console.log('Fetching all questions...');
            const questions = await this.questionModel.find().lean().exec();
            console.log(`Found ${questions.length} questions`);
            return questions;
        }
        catch (error) {
            console.error('Error fetching questions:', error);
            throw new common_1.InternalServerErrorException('Failed to fetch questions');
        }
    }
    async findById(payload) {
        console.log('Finding Question by ID:', payload.id);
        if (!(0, mongoose_2.isValidObjectId)(payload.id)) {
            throw new common_1.BadRequestException('Invalid Question ID format');
        }
        const question = await this.questionModel.findById(payload.id).exec();
        if (!question) {
            throw new common_1.NotFoundException(`Question with ID ${payload.id} not found`);
        }
        return question;
    }
    async findByArticle(articleId) {
        if (!mongoose_2.Types.ObjectId.isValid(articleId)) {
            throw new common_1.BadRequestException('Invalid article ID');
        }
        return this.questionModel
            .find({ article: articleId })
            .populate('article')
            .sort({ num: 1 })
            .exec();
    }
    async update(id, updateQuestionDto) {
        if (!(0, mongoose_2.isValidObjectId)(id)) {
            throw new common_1.BadRequestException('Invalid Question ID format');
        }
        const existingQuestion = await this.questionModel.findById(id).exec();
        if (!existingQuestion) {
            throw new common_1.NotFoundException(`Question with ID ${id} not found`);
        }
        const updateData = { ...updateQuestionDto };
        if (updateData.evaluation) {
            updateData.note = this.calculateNote(updateData.evaluation);
        }
        try {
            const updatedQuestion = await this.questionModel
                .findByIdAndUpdate(id, updateData, { new: true })
                .exec();
            if (!updatedQuestion) {
                throw new common_1.NotFoundException(`Question with ID ${id} not found`);
            }
            return updatedQuestion;
        }
        catch (error) {
            console.error('Error updating question:', error);
            throw new common_1.InternalServerErrorException('Failed to update question');
        }
    }
    async remove(id) {
        const filter = { _id: id };
        return this.questionModel.deleteOne(filter);
    }
};
exports.QuestionsService = QuestionsService;
exports.QuestionsService = QuestionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)('Question')),
    __param(1, (0, mongoose_1.InjectModel)('Chapter')),
    __param(2, (0, mongoose_1.InjectModel)('IsoStandard')),
    __param(3, (0, mongoose_1.InjectModel)('Article')),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object, typeof (_c = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _c : Object, typeof (_d = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _d : Object, typeof (_e = typeof azure_blob_service_1.AzureStorageService !== "undefined" && azure_blob_service_1.AzureStorageService) === "function" ? _e : Object, typeof (_f = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _f : Object])
], QuestionsService);


/***/ }),

/***/ "./apps/audit/src/questions/schemas/question.schema.ts":
/*!*************************************************************!*\
  !*** ./apps/audit/src/questions/schemas/question.schema.ts ***!
  \*************************************************************/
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
exports.QuestionSchema = exports.Question = exports.EvaluationStatus = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
var EvaluationStatus;
(function (EvaluationStatus) {
    EvaluationStatus["NON_COMPLIANT"] = "Non Compliant";
    EvaluationStatus["PARTIALLY_COMPLIANT"] = "Partially Compliant";
    EvaluationStatus["MOSTLY_COMPLIANT"] = "Mostly Compliant";
    EvaluationStatus["FULLY_COMPLIANT"] = "Fully Compliant";
    EvaluationStatus["NON_APPLICABLE"] = "Not Applicable";
})(EvaluationStatus || (exports.EvaluationStatus = EvaluationStatus = {}));
let Question = class Question {
    number;
    qst;
    evaluation;
    observation;
    note;
    article;
};
exports.Question = Question;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Question.prototype, "number", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Question.prototype, "qst", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: EvaluationStatus, required: true }),
    __metadata("design:type", String)
], Question.prototype, "evaluation", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Question.prototype, "observation", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, max: 100, required: true }),
    __metadata("design:type", Number)
], Question.prototype, "note", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Article', required: true }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], Question.prototype, "article", void 0);
exports.Question = Question = __decorate([
    (0, mongoose_1.Schema)()
], Question);
exports.QuestionSchema = mongoose_1.SchemaFactory.createForClass(Question);
exports.QuestionSchema.pre('save', function (next) {
    const evaluationScoreMap = {
        [EvaluationStatus.NON_COMPLIANT]: 0,
        [EvaluationStatus.PARTIALLY_COMPLIANT]: 45,
        [EvaluationStatus.MOSTLY_COMPLIANT]: 75,
        [EvaluationStatus.FULLY_COMPLIANT]: 100,
        [EvaluationStatus.NON_APPLICABLE]: 0,
    };
    if (this.evaluation && (this.note === undefined || this.note === null)) {
        this.note = evaluationScoreMap[this.evaluation];
    }
    next();
});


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

/***/ "class-validator":
/*!**********************************!*\
  !*** external "class-validator" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("class-validator");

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
/*!********************************!*\
  !*** ./apps/audit/src/main.ts ***!
  \********************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const audit_module_1 = __webpack_require__(/*! ./audit.module */ "./apps/audit/src/audit.module.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
dotenv.config();
async function bootstrap() {
    const app = await core_1.NestFactory.create(audit_module_1.AuditModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
            queue: 'audit_queue',
            noAck: false,
            queueOptions: {
                durable: false,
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
    const port = process.env.AUDIT_PORT || 3003;
    await app.listen(port);
    console.log('Audit microservice is listening on RabbitMQ');
    const logger = new common_1.Logger('Bootstrap');
    logger.log('Connecting to RabbitMQ...');
}
bootstrap();

})();

/******/ })()
;