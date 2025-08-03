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

/***/ "./apps/audit/src/article/dto/update-article.dto.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/article/dto/update-article.dto.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateArticleDto = void 0;
const mapped_types_1 = __webpack_require__(/*! @nestjs/mapped-types */ "@nestjs/mapped-types");
const create_article_dto_1 = __webpack_require__(/*! ./create-article.dto */ "./apps/audit/src/article/dto/create-article.dto.ts");
class UpdateArticleDto extends (0, mapped_types_1.PartialType)(create_article_dto_1.CreateArticleDto) {
    id;
}
exports.UpdateArticleDto = UpdateArticleDto;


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

/***/ "./apps/audit/src/chapter/dto/update-chapter.dto.ts":
/*!**********************************************************!*\
  !*** ./apps/audit/src/chapter/dto/update-chapter.dto.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateChapterDto = void 0;
const mapped_types_1 = __webpack_require__(/*! @nestjs/mapped-types */ "@nestjs/mapped-types");
const create_chapter_dto_1 = __webpack_require__(/*! ./create-chapter.dto */ "./apps/audit/src/chapter/dto/create-chapter.dto.ts");
class UpdateChapterDto extends (0, mapped_types_1.PartialType)(create_chapter_dto_1.CreateChapterDto) {
}
exports.UpdateChapterDto = UpdateChapterDto;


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

/***/ "./apps/audit/src/comments/dto/update-comment.dto.ts":
/*!***********************************************************!*\
  !*** ./apps/audit/src/comments/dto/update-comment.dto.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateCommentDto = void 0;
const mapped_types_1 = __webpack_require__(/*! @nestjs/mapped-types */ "@nestjs/mapped-types");
const create_comment_dto_1 = __webpack_require__(/*! ./create-comment.dto */ "./apps/audit/src/comments/dto/create-comment.dto.ts");
class UpdateCommentDto extends (0, mapped_types_1.PartialType)(create_comment_dto_1.CreateCommentDto) {
    id;
}
exports.UpdateCommentDto = UpdateCommentDto;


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

/***/ "./apps/audit/src/iso_standards/dto/update-iso_standard.dto.ts":
/*!*********************************************************************!*\
  !*** ./apps/audit/src/iso_standards/dto/update-iso_standard.dto.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateIsoStandardDto = void 0;
const mapped_types_1 = __webpack_require__(/*! @nestjs/mapped-types */ "@nestjs/mapped-types");
const create_iso_standard_dto_1 = __webpack_require__(/*! ./create-iso_standard.dto */ "./apps/audit/src/iso_standards/dto/create-iso_standard.dto.ts");
class UpdateIsoStandardDto extends (0, mapped_types_1.PartialType)(create_iso_standard_dto_1.CreateIsoStandardDto) {
}
exports.UpdateIsoStandardDto = UpdateIsoStandardDto;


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

/***/ "./apps/audit/src/questions/dto/update-question.dto.ts":
/*!*************************************************************!*\
  !*** ./apps/audit/src/questions/dto/update-question.dto.ts ***!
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
exports.UpdateQuestionDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const question_schema_1 = __webpack_require__(/*! ../schemas/question.schema */ "./apps/audit/src/questions/schemas/question.schema.ts");
class UpdateQuestionDto {
    number;
    qst;
    evaluation;
    observation;
}
exports.UpdateQuestionDto = UpdateQuestionDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateQuestionDto.prototype, "number", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateQuestionDto.prototype, "qst", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", typeof (_a = typeof question_schema_1.EvaluationStatus !== "undefined" && question_schema_1.EvaluationStatus) === "function" ? _a : Object)
], UpdateQuestionDto.prototype, "evaluation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateQuestionDto.prototype, "observation", void 0);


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

/***/ "./apps/auth/src/enums/Role.enum.ts":
/*!******************************************!*\
  !*** ./apps/auth/src/enums/Role.enum.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Role = void 0;
var Role;
(function (Role) {
    Role["Employee"] = "employee";
    Role["Admin"] = "admin";
    Role["QualityManager"] = "quality manager";
    Role["Auditor"] = "auditor";
    Role["TechManager"] = "tech manager";
    Role["TopManagement"] = "top management";
})(Role || (exports.Role = Role = {}));


/***/ }),

/***/ "./apps/auth/src/roles.decorator.ts":
/*!******************************************!*\
  !*** ./apps/auth/src/roles.decorator.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Roles = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const Roles = (...roles) => (0, common_1.SetMetadata)('roles', roles);
exports.Roles = Roles;


/***/ }),

/***/ "./apps/auth/src/users/dtos/changePassword.dto.ts":
/*!********************************************************!*\
  !*** ./apps/auth/src/users/dtos/changePassword.dto.ts ***!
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChangePasswordDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class ChangePasswordDto {
    email;
    oldPassword;
    newPassword;
}
exports.ChangePasswordDto = ChangePasswordDto;
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "oldPassword", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6),
    (0, class_validator_1.Matches)(/^(?=.*[0-9])/, { message: 'Password must contain at least one number' }),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "newPassword", void 0);


/***/ }),

/***/ "./apps/auth/src/users/dtos/createuser.dto.ts":
/*!****************************************************!*\
  !*** ./apps/auth/src/users/dtos/createuser.dto.ts ***!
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.createUserDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class createUserDto {
    email;
    password;
    firstName;
    lastName;
}
exports.createUserDto = createUserDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], createUserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(8),
    __metadata("design:type", String)
], createUserDto.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], createUserDto.prototype, "firstName", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], createUserDto.prototype, "lastName", void 0);


/***/ }),

/***/ "./apps/auth/src/users/dtos/forget-password.dto.ts":
/*!*********************************************************!*\
  !*** ./apps/auth/src/users/dtos/forget-password.dto.ts ***!
  \*********************************************************/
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
exports.ForgetPasswordDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class ForgetPasswordDto {
    email;
}
exports.ForgetPasswordDto = ForgetPasswordDto;
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], ForgetPasswordDto.prototype, "email", void 0);


/***/ }),

/***/ "./apps/auth/src/users/dtos/loginuser.dto.ts":
/*!***************************************************!*\
  !*** ./apps/auth/src/users/dtos/loginuser.dto.ts ***!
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.loginUserDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class loginUserDto {
    email;
    password;
}
exports.loginUserDto = loginUserDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], loginUserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(8),
    __metadata("design:type", String)
], loginUserDto.prototype, "password", void 0);


/***/ }),

/***/ "./apps/auth/src/users/dtos/refresh-token.dto.ts":
/*!*******************************************************!*\
  !*** ./apps/auth/src/users/dtos/refresh-token.dto.ts ***!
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RefreshTokenDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class RefreshTokenDto {
    refreshToken;
}
exports.RefreshTokenDto = RefreshTokenDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RefreshTokenDto.prototype, "refreshToken", void 0);


/***/ }),

/***/ "./apps/auth/src/users/dtos/reset-password.dto.ts":
/*!********************************************************!*\
  !*** ./apps/auth/src/users/dtos/reset-password.dto.ts ***!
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ResetPasswordDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class ResetPasswordDto {
    resetToken;
    newPassword;
}
exports.ResetPasswordDto = ResetPasswordDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ResetPasswordDto.prototype, "resetToken", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6),
    (0, class_validator_1.Matches)(/^(?=.*[0-9])/, { message: 'Password must contain at least one number' }),
    __metadata("design:type", String)
], ResetPasswordDto.prototype, "newPassword", void 0);


/***/ }),

/***/ "./apps/auth/src/users/dtos/updateUser.dto.ts":
/*!****************************************************!*\
  !*** ./apps/auth/src/users/dtos/updateUser.dto.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.updateUserDto = void 0;
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const createuser_dto_1 = __webpack_require__(/*! ./createuser.dto */ "./apps/auth/src/users/dtos/createuser.dto.ts");
class updateUserDto extends (0, swagger_1.PartialType)(createuser_dto_1.createUserDto) {
}
exports.updateUserDto = updateUserDto;


/***/ }),

/***/ "./apps/auth/src/users/dtos/verifyEmail.dto.ts":
/*!*****************************************************!*\
  !*** ./apps/auth/src/users/dtos/verifyEmail.dto.ts ***!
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VerifyEmailDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class VerifyEmailDto {
    email;
    otp;
}
exports.VerifyEmailDto = VerifyEmailDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], VerifyEmailDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(6, 6),
    __metadata("design:type", String)
], VerifyEmailDto.prototype, "otp", void 0);


/***/ }),

/***/ "./apps/auth/src/users/services/mail.service.ts":
/*!******************************************************!*\
  !*** ./apps/auth/src/users/services/mail.service.ts ***!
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MailService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const nodemailer = __webpack_require__(/*! nodemailer */ "nodemailer");
const otpGenerator = __webpack_require__(/*! otp-generator */ "otp-generator");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
dotenv.config();
let MailService = class MailService {
    configService;
    otpStorage = new Map();
    transporter;
    constructor(configService) {
        this.configService = configService;
        console.log({
            host: this.configService.get('EMAIL_HOST'),
            port: this.configService.get('EMAIL_PORT'),
            user: this.configService.get('EMAIL_USER'),
            pass: this.configService.get('EMAIL_PASS'),
        });
        this.transporter = nodemailer.createTransport({
            host: this.configService.get('EMAIL_HOST'),
            port: this.configService.get('EMAIL_PORT'),
            secure: false,
            auth: {
                user: this.configService.get('EMAIL_USER'),
                pass: this.configService.get('EMAIL_PASS'),
            },
        });
        this.transporter.verify((error, success) => {
            if (error) {
                console.error('Transporter verification failed:', error);
            }
            else {
                console.log('Transporter is ready to send emails');
            }
        });
    }
    generateOtp(email) {
        const otp = otpGenerator.generate(6, {
            digits: true,
            lowerCaseAlphabets: false,
            upperCaseAlphabets: false,
            specialChars: false,
        });
        const expiry = this.configService.get('OTP_EXPIRY') || 3600;
        const expiresAt = Date.now() + expiry * 1000;
        this.otpStorage.set(email, { otp, expiresAt });
        return otp;
    }
    async sendOtpEmail(email) {
        const otp = this.generateOtp(email);
        try {
            await this.transporter.sendMail({
                from: this.configService.get('EMAIL_USER'),
                to: email,
                subject: 'Your OTP Code',
                html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          
          <!-- Company Logo -->
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR32lMV75Cy9AbduUZUyOcH8SWOOguW4kN2JQ&s" alt="Company Logo" style="width: 120px; height: auto;">
          </div>
  
          <h2 style="color: #333; text-align: center;">🔐 Verify Your Email</h2>
          
          <p style="text-align: center;">Thank you for registering! 🎉<br>To complete your registration, please use the following verification code:</p>
          
          <div style="background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 26px; font-weight: bold; letter-spacing: 5px; margin: 20px 0; border-radius: 5px;">
            ${otp}
          </div>
          
          <p style="text-align: center;">⏳ This code will expire in 1 hour.</p>
          
          <p style="font-size: 14px; color: #777; text-align: center;">If you did not request this registration, please ignore this email. </p>
        </div>
      `,
            });
            console.log('OTP email sent successfully to:', email);
            return otp;
        }
        catch (error) {
            console.error('Error sending OTP email:', {
                message: error.message,
                code: error.code,
                response: error.response,
                stack: error.stack,
            });
            throw new Error('Failed to send OTP email. Please try again later.');
        }
    }
    async verifyOtp(email, otp) {
        const storedOtp = this.otpStorage.get(email);
        if (!storedOtp || storedOtp.otp !== otp || storedOtp.expiresAt < Date.now()) {
            return false;
        }
        this.otpStorage.delete(email);
        return true;
    }
    async sendPasswordResetEmail(email, token) {
        const resetLink = `http://localhost:3001/users/reset-password?token=${token}`;
        const mailOptions = {
            from: this.configService.get('EMAIL_USER'),
            to: email,
            subject: 'Password Reset Request',
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          
          <!-- Company Logo -->
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR32lMV75Cy9AbduUZUyOcH8SWOOguW4kN2JQ&s" alt="Company Logo" style="width: 120px; height: auto;">
          </div>
  
          <h2 style="color: #333; text-align: center;">🔐 Reset Your Password </h2>
          
          <p style="text-align: center;">You forgot your password! 🎉<br>Use this token to create another one!</p>
          
          <div style="background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 26px; font-weight: bold; letter-spacing: 5px; margin: 20px 0; border-radius: 5px;">
            ${resetLink}
          </div>
          
          <p style="text-align: center;">⏳ This code will expire in 1 hour.</p>
          
          <p style="font-size: 14px; color: #777; text-align: center;">If you did not request this registration, please ignore this email. </p>
        </div>
      `,
        };
        await this.transporter.sendMail(mailOptions);
    }
};
exports.MailService = MailService;
exports.MailService = MailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], MailService);


/***/ }),

/***/ "./apps/event/src/dtos/create-event.dto.ts":
/*!*************************************************!*\
  !*** ./apps/event/src/dtos/create-event.dto.ts ***!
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateEventDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class CreateEventDto {
    title;
    start;
    end;
    category;
    eventType;
    description;
}
exports.CreateEventDto = CreateEventDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateEventDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateEventDto.prototype, "start", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEventDto.prototype, "end", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsIn)(['Primary', 'Success', 'Warning', 'Danger']),
    __metadata("design:type", String)
], CreateEventDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['Audit', 'Action', 'Meeting', 'Reminder']),
    __metadata("design:type", String)
], CreateEventDto.prototype, "eventType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateEventDto.prototype, "description", void 0);


/***/ }),

/***/ "./apps/gateway/src/audit/audit.controller.ts":
/*!****************************************************!*\
  !*** ./apps/gateway/src/audit/audit.controller.ts ***!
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
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuditController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const create_iso_standard_dto_1 = __webpack_require__(/*! apps/audit/src/iso_standards/dto/create-iso_standard.dto */ "./apps/audit/src/iso_standards/dto/create-iso_standard.dto.ts");
const audit_service_1 = __webpack_require__(/*! ./audit.service */ "./apps/gateway/src/audit/audit.service.ts");
const update_iso_standard_dto_1 = __webpack_require__(/*! apps/audit/src/iso_standards/dto/update-iso_standard.dto */ "./apps/audit/src/iso_standards/dto/update-iso_standard.dto.ts");
const create_chapter_dto_1 = __webpack_require__(/*! apps/audit/src/chapter/dto/create-chapter.dto */ "./apps/audit/src/chapter/dto/create-chapter.dto.ts");
const update_chapter_dto_1 = __webpack_require__(/*! apps/audit/src/chapter/dto/update-chapter.dto */ "./apps/audit/src/chapter/dto/update-chapter.dto.ts");
const create_article_dto_1 = __webpack_require__(/*! apps/audit/src/article/dto/create-article.dto */ "./apps/audit/src/article/dto/create-article.dto.ts");
const update_article_dto_1 = __webpack_require__(/*! apps/audit/src/article/dto/update-article.dto */ "./apps/audit/src/article/dto/update-article.dto.ts");
const mongoose_1 = __webpack_require__(/*! mongoose */ "mongoose");
const create_question_dto_1 = __webpack_require__(/*! apps/audit/src/questions/dto/create-question.dto */ "./apps/audit/src/questions/dto/create-question.dto.ts");
const update_question_dto_1 = __webpack_require__(/*! apps/audit/src/questions/dto/update-question.dto */ "./apps/audit/src/questions/dto/update-question.dto.ts");
const create_comment_dto_1 = __webpack_require__(/*! apps/audit/src/comments/dto/create-comment.dto */ "./apps/audit/src/comments/dto/create-comment.dto.ts");
const update_comment_dto_1 = __webpack_require__(/*! apps/audit/src/comments/dto/update-comment.dto */ "./apps/audit/src/comments/dto/update-comment.dto.ts");
let AuditController = class AuditController {
    auditService;
    constructor(auditService) {
        this.auditService = auditService;
    }
    async create(createIsoDto) {
        return this.auditService.createIso(createIsoDto);
    }
    async findAll() {
        return this.auditService.findAllStandards();
    }
    async findOne(id) {
        return this.auditService.findOneStandard(id);
    }
    async update(id, updateIsoStandardDto) {
        return this.auditService.update(id, updateIsoStandardDto);
    }
    async remove(id) {
        console.log('Gateway Controller received id:', id);
        return this.auditService.remove(id);
    }
    createChapter(createChapterDto) {
        return this.auditService.createChapter(createChapterDto);
    }
    findAllChapters() {
        console.log('Gateway: Calling findAllChapters');
        return this.auditService.findAllChapters();
    }
    findOneChapter(id) {
        if (!(0, mongoose_1.isValidObjectId)(id)) {
            throw new common_1.BadRequestException(`Invalid chapter ID format: '${id}'`);
        }
        return this.auditService.findOneChapter(id);
    }
    findByIsoStandard(isoStandardId) {
        if (!(0, mongoose_1.isValidObjectId)(isoStandardId)) {
            throw new common_1.BadRequestException(`Invalid standard ID format: '${isoStandardId}'`);
        }
        return this.auditService.findChaptersByIsoStandard(isoStandardId);
    }
    updateChapter(id, updateChapterDto) {
        return this.auditService.updateChapter(id, updateChapterDto);
    }
    removeChapter(id) {
        console.log('Gateway: Calling removeChapter with ID:', id);
        return this.auditService.removeChapter(id);
    }
    async createArticle(createArticleDto) {
        return this.auditService.createArticle(createArticleDto);
    }
    async findAllArticles() {
        return this.auditService.findAllArticles();
    }
    findOneArticle(id) {
        return this.auditService.findOneArticle(id);
    }
    findArticleByChapter(chapterId) {
        return this.auditService.findArticlesByChapter(chapterId);
    }
    updateArticle(id, updateArticleDto) {
        return this.auditService.updateArticle(id, updateArticleDto);
    }
    removeArticle(id) {
        return this.auditService.removeArticle(id);
    }
    async createQuestion(createQuestionDto) {
        console.log('Received createQuestion request:', createQuestionDto);
        return this.auditService.createQuestion(createQuestionDto);
    }
    async findAllQuestions() {
        return this.auditService.findAllQuestions();
    }
    findOneQuestion(id) {
        return this.auditService.findOneQuestion(id);
    }
    updateQuestion(id, updateQuestionDto) {
        return this.auditService.updateQuestion(id, updateQuestionDto);
    }
    removeQuestion(id) {
        return this.auditService.removeQuestion(id);
    }
    findQuestionsByArticle(articleId) {
        return this.auditService.findQuestionsByArticle(articleId);
    }
    async createComment(createCommentDto) {
        return this.auditService.createComment(createCommentDto);
    }
    async findAllComments() {
        return this.auditService.findAllComments();
    }
    findOneComment(id) {
        return this.auditService.findOneComment(id);
    }
    updateComment(id, updateCommentDto) {
        return this.auditService.updateComment(id, updateCommentDto);
    }
    removeComment(id) {
        return this.auditService.removeComment(id);
    }
};
exports.AuditController = AuditController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_iso_standard_dto_1.CreateIsoStandardDto !== "undefined" && create_iso_standard_dto_1.CreateIsoStandardDto) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], AuditController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_d = typeof update_iso_standard_dto_1.UpdateIsoStandardDto !== "undefined" && update_iso_standard_dto_1.UpdateIsoStandardDto) === "function" ? _d : Object]),
    __metadata("design:returntype", typeof (_e = typeof Promise !== "undefined" && Promise) === "function" ? _e : Object)
], AuditController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], AuditController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('chapters'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof create_chapter_dto_1.CreateChapterDto !== "undefined" && create_chapter_dto_1.CreateChapterDto) === "function" ? _g : Object]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "createChapter", null);
__decorate([
    (0, common_1.Get)('findAllChapters'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], AuditController.prototype, "findAllChapters", null);
__decorate([
    (0, common_1.Get)('chapters/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "findOneChapter", null);
__decorate([
    (0, common_1.Get)('chapters/isoStandard/:isoStandardId'),
    __param(0, (0, common_1.Param)('isoStandardId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "findByIsoStandard", null);
__decorate([
    (0, common_1.Put)('chapters/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_j = typeof update_chapter_dto_1.UpdateChapterDto !== "undefined" && update_chapter_dto_1.UpdateChapterDto) === "function" ? _j : Object]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "updateChapter", null);
__decorate([
    (0, common_1.Delete)('chapters/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "removeChapter", null);
__decorate([
    (0, common_1.Post)('createArticle'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_k = typeof create_article_dto_1.CreateArticleDto !== "undefined" && create_article_dto_1.CreateArticleDto) === "function" ? _k : Object]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "createArticle", null);
__decorate([
    (0, common_1.Get)('findAllArticles'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_l = typeof Promise !== "undefined" && Promise) === "function" ? _l : Object)
], AuditController.prototype, "findAllArticles", null);
__decorate([
    (0, common_1.Get)('findoneArticle/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], AuditController.prototype, "findOneArticle", null);
__decorate([
    (0, common_1.Get)('/findArticleByChapter/:chapterId'),
    __param(0, (0, common_1.Param)('chapterId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "findArticleByChapter", null);
__decorate([
    (0, common_1.Put)('articles/updateArticle/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_o = typeof update_article_dto_1.UpdateArticleDto !== "undefined" && update_article_dto_1.UpdateArticleDto) === "function" ? _o : Object]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "updateArticle", null);
__decorate([
    (0, common_1.Delete)('removeArticle/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "removeArticle", null);
__decorate([
    (0, common_1.Post)('createQuestion'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe()),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_p = typeof create_question_dto_1.CreateQuestionDto !== "undefined" && create_question_dto_1.CreateQuestionDto) === "function" ? _p : Object]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "createQuestion", null);
__decorate([
    (0, common_1.Get)('findAllQuestions'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_q = typeof Promise !== "undefined" && Promise) === "function" ? _q : Object)
], AuditController.prototype, "findAllQuestions", null);
__decorate([
    (0, common_1.Get)('findoneQuestion/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_r = typeof Promise !== "undefined" && Promise) === "function" ? _r : Object)
], AuditController.prototype, "findOneQuestion", null);
__decorate([
    (0, common_1.Put)('updateQuestion/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_s = typeof update_question_dto_1.UpdateQuestionDto !== "undefined" && update_question_dto_1.UpdateQuestionDto) === "function" ? _s : Object]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "updateQuestion", null);
__decorate([
    (0, common_1.Delete)('removeQuestion/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "removeQuestion", null);
__decorate([
    (0, common_1.Get)('/findQuestionsByArticle/:articleId'),
    __param(0, (0, common_1.Param)('articleId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "findQuestionsByArticle", null);
__decorate([
    (0, common_1.Post)('createComment'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_t = typeof create_comment_dto_1.CreateCommentDto !== "undefined" && create_comment_dto_1.CreateCommentDto) === "function" ? _t : Object]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "createComment", null);
__decorate([
    (0, common_1.Get)('findAllComments'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_u = typeof Promise !== "undefined" && Promise) === "function" ? _u : Object)
], AuditController.prototype, "findAllComments", null);
__decorate([
    (0, common_1.Get)('findOneComment/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_v = typeof Promise !== "undefined" && Promise) === "function" ? _v : Object)
], AuditController.prototype, "findOneComment", null);
__decorate([
    (0, common_1.Put)('updateComment/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_w = typeof update_comment_dto_1.UpdateCommentDto !== "undefined" && update_comment_dto_1.UpdateCommentDto) === "function" ? _w : Object]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "updateComment", null);
__decorate([
    (0, common_1.Delete)('removeComment/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_x = typeof Promise !== "undefined" && Promise) === "function" ? _x : Object)
], AuditController.prototype, "removeComment", null);
exports.AuditController = AuditController = __decorate([
    (0, common_1.Controller)('iso-standards'),
    __metadata("design:paramtypes", [typeof (_a = typeof audit_service_1.AuditService !== "undefined" && audit_service_1.AuditService) === "function" ? _a : Object])
], AuditController);


/***/ }),

/***/ "./apps/gateway/src/audit/audit.module.ts":
/*!************************************************!*\
  !*** ./apps/gateway/src/audit/audit.module.ts ***!
  \************************************************/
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
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const audit_service_1 = __webpack_require__(/*! ./audit.service */ "./apps/gateway/src/audit/audit.service.ts");
const audit_controller_1 = __webpack_require__(/*! ./audit.controller */ "./apps/gateway/src/audit/audit.controller.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const article_module_1 = __webpack_require__(/*! apps/audit/src/article/article.module */ "./apps/audit/src/article/article.module.ts");
const chapter_module_1 = __webpack_require__(/*! apps/audit/src/chapter/chapter.module */ "./apps/audit/src/chapter/chapter.module.ts");
const iso_standards_module_1 = __webpack_require__(/*! apps/audit/src/iso_standards/iso_standards.module */ "./apps/audit/src/iso_standards/iso_standards.module.ts");
const questions_module_1 = __webpack_require__(/*! apps/audit/src/questions/questions.module */ "./apps/audit/src/questions/questions.module.ts");
let AuditModule = class AuditModule {
};
exports.AuditModule = AuditModule;
exports.AuditModule = AuditModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([
                {
                    name: 'AUDIT_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'audit_queue',
                        queueOptions: {
                            durable: false
                        },
                    },
                },
            ]),
            database_1.DatabaseModule, iso_standards_module_1.IsoStandardsModule, chapter_module_1.ChapterModule, article_module_1.ArticleModule, questions_module_1.QuestionsModule
        ],
        providers: [audit_service_1.AuditService],
        controllers: [audit_controller_1.AuditController],
        exports: [audit_service_1.AuditService],
    })
], AuditModule);


/***/ }),

/***/ "./apps/gateway/src/audit/audit.service.ts":
/*!*************************************************!*\
  !*** ./apps/gateway/src/audit/audit.service.ts ***!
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuditService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let AuditService = class AuditService {
    auditClient;
    constructor(auditClient) {
        this.auditClient = auditClient;
    }
    async createIso(createIsoDto) {
        console.log('Sending create command with DTO:', createIsoDto);
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send('iso.create', createIsoDto));
    }
    async findAllStandards() {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'iso.findAll' }, {}));
    }
    async findOneStandard(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'iso.findOne' }, { id }));
    }
    async update(id, updateIsoStandardDto) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'iso.update' }, { id, updateIsoStandardDto }));
    }
    async remove(id) {
        console.log('Sending remove command with id:', id);
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'iso.remove' }, { id }));
    }
    async createChapter(createChapterDto) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'createChapter' }, createChapterDto));
    }
    async findAllChapters() {
        console.log('Sending findAllChapters message');
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findAllChapters' }, {}));
    }
    async findOneChapter(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findOneChapter' }, { id }));
    }
    async updateChapter(id, updateChapterDto) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'updateChapter' }, { id, updateChapterDto }));
    }
    async removeChapter(id) {
        console.log('Removing chapter with ID:', id);
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'removeChapter' }, id));
    }
    async findChaptersByIsoStandard(standardId) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'getChaptersByStandard' }, { standardId }));
    }
    async createArticle(createArticleDto) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'createArticle' }, createArticleDto));
    }
    async findAllArticles() {
        console.log('Sending findAll request');
        try {
            const result = await (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findAllArticles' }, {}));
            console.log('Received result', result);
            return result;
        }
        catch (err) {
            console.error('Error in findAllArticles', err);
            throw err;
        }
    }
    async findOneArticle(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findOneArticle' }, { id }));
    }
    async updateArticle(id, updateArticleDto) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'updateArticle' }, { id, updateArticleDto }));
    }
    async removeArticle(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'removeArticle' }, id));
    }
    async findArticlesByChapter(chapterId) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'getArticlesByChapter' }, { chapterId }));
    }
    async createQuestion(createQuestionDto) {
        console.log('Sending createQuestion command with DTO:', createQuestionDto);
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'createQuestion' }, createQuestionDto));
    }
    async findAllQuestions() {
        console.log('Sending findAll request');
        try {
            const result = await (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findAllQuestions' }, {}));
            console.log('Received result', result);
            return result;
        }
        catch (err) {
            console.error('Error in findAllQuestions', err);
            throw err;
        }
    }
    async findOneQuestion(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findOneQuestion' }, { id }));
    }
    async updateQuestion(id, updateQuestionDto) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'updateQuestion' }, { id, updateQuestionDto }));
    }
    async removeQuestion(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'removeQuestion' }, id));
    }
    async findQuestionsByArticle(articleId) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'getQuestionsByArticle' }, { articleId }));
    }
    async createComment(createCommentDto) {
        console.log('Sending createComment command with DTO:', createCommentDto);
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'createComment' }, createCommentDto));
    }
    async findAllComments() {
        console.log('Sending findAllComments request');
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findAllComments' }, {}));
    }
    async findOneComment(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'findOneComment' }, { id }));
    }
    async updateComment(id, updateCommentDto) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'updateComment' }, { id, updateCommentDto }));
    }
    async removeComment(id) {
        return (0, rxjs_1.firstValueFrom)(this.auditClient.send({ cmd: 'removeComment' }, id));
    }
};
exports.AuditService = AuditService;
exports.AuditService = AuditService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('AUDIT_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], AuditService);


/***/ }),

/***/ "./apps/gateway/src/auth/auth.controller.ts":
/*!**************************************************!*\
  !*** ./apps/gateway/src/auth/auth.controller.ts ***!
  \**************************************************/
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
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const auth_service_1 = __webpack_require__(/*! ./auth.service */ "./apps/gateway/src/auth/auth.service.ts");
const createuser_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/createuser.dto */ "./apps/auth/src/users/dtos/createuser.dto.ts");
const verifyEmail_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/verifyEmail.dto */ "./apps/auth/src/users/dtos/verifyEmail.dto.ts");
const loginuser_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/loginuser.dto */ "./apps/auth/src/users/dtos/loginuser.dto.ts");
const refresh_token_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/refresh-token.dto */ "./apps/auth/src/users/dtos/refresh-token.dto.ts");
const forget_password_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/forget-password.dto */ "./apps/auth/src/users/dtos/forget-password.dto.ts");
const reset_password_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/reset-password.dto */ "./apps/auth/src/users/dtos/reset-password.dto.ts");
const changePassword_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/changePassword.dto */ "./apps/auth/src/users/dtos/changePassword.dto.ts");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const Role_enum_1 = __webpack_require__(/*! apps/auth/src/enums/Role.enum */ "./apps/auth/src/enums/Role.enum.ts");
const roles_decorator_1 = __webpack_require__(/*! apps/auth/src/roles.decorator */ "./apps/auth/src/roles.decorator.ts");
const auth_guard_1 = __webpack_require__(/*! ../guards/auth.guard */ "./apps/gateway/src/guards/auth.guard.ts");
const roles_guard_1 = __webpack_require__(/*! ../guards/roles.guard */ "./apps/gateway/src/guards/roles.guard.ts");
const updateUser_dto_1 = __webpack_require__(/*! apps/auth/src/users/dtos/updateUser.dto */ "./apps/auth/src/users/dtos/updateUser.dto.ts");
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    async registerEmployee(createUserDto) {
        return this.authService.registerEmployee(createUserDto);
    }
    async registerQualityManager(createUserDto) {
        return this.authService.registerQualityManager(createUserDto);
    }
    async registerAuditor(createUserDto) {
        return this.authService.registerAuditor(createUserDto);
    }
    async registerTechManager(createUserDto) {
        return this.authService.registerTechManager(createUserDto);
    }
    async registerTopManagement(createUserDto) {
        return this.authService.registerTopManagement(createUserDto);
    }
    async verifyEmail(verifyEmailDto) {
        return this.authService.verifyEmail(verifyEmailDto);
    }
    async searchUsers(searchTerm) {
        if (!searchTerm) {
            return [];
        }
        return this.authService.searchUsers(searchTerm);
    }
    async getAllUsers() {
        return this.authService.getAllUsers();
    }
    async getUserCount() {
        const count = await this.authService.getUserCount();
        return { totalUsers: count };
    }
    async getUserById(id) {
        return this.authService.getUserById(id.toString());
    }
    async login(loginUserDto) {
        return this.authService.login(loginUserDto);
    }
    async refreshTokens(refreshTokenDto) {
        return this.authService.refreshTokens(refreshTokenDto);
    }
    async changePassword(changePasswordDto, req) {
        return this.authService.changePassword(changePasswordDto);
    }
    async forgotPassword(forgotPasswordDto) {
        return this.authService.forgotPassword(forgotPasswordDto);
    }
    async resetPassword(resetPasswordDto) {
        return this.authService.resetPassword(resetPasswordDto);
    }
    async logout(authHeader) {
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('Token not provided or invalid format');
        }
        const token = authHeader.slice(7);
        return this.authService.logout(token);
    }
    async updateUserRole(userId, newRole) {
        return this.authService.updateUserRole(userId, newRole);
    }
    async toggleUserActivation(userId, isActive) {
        return this.authService.toggleActivation(userId, isActive);
    }
    async updateUser(userId, updateUserDto) {
        return this.authService.updateUser(userId, updateUserDto);
    }
    async deleteUser(userId) {
        return this.authService.deleteUser(userId);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('register_Employee'),
    (0, common_1.UsePipes)(common_1.ValidationPipe),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerEmployee", null);
__decorate([
    (0, common_1.Post)('register_Quality_Manager'),
    (0, common_1.UsePipes)(common_1.ValidationPipe),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerQualityManager", null);
__decorate([
    (0, common_1.Post)('register_Auditor'),
    (0, common_1.UsePipes)(common_1.ValidationPipe),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerAuditor", null);
__decorate([
    (0, common_1.Post)('register_Tech_Manager'),
    (0, common_1.UsePipes)(common_1.ValidationPipe),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _e : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerTechManager", null);
__decorate([
    (0, common_1.Post)('register_Top_Management'),
    (0, common_1.UsePipes)(common_1.ValidationPipe),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _f : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerTopManagement", null);
__decorate([
    (0, common_1.Post)('verify-email'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof verifyEmail_dto_1.VerifyEmailDto !== "undefined" && verifyEmail_dto_1.VerifyEmailDto) === "function" ? _g : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyEmail", null);
__decorate([
    (0, common_1.Get)('search'),
    (0, swagger_1.ApiOperation)({ summary: 'Search users by a search term' }),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "searchUsers", null);
__decorate([
    (0, common_1.Get)('get-all'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RoleGuard),
    (0, roles_decorator_1.Roles)(Role_enum_1.Role.Admin),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getAllUsers", null);
__decorate([
    (0, common_1.Get)('count'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getUserCount", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getUserById", null);
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof loginuser_dto_1.loginUserDto !== "undefined" && loginuser_dto_1.loginUserDto) === "function" ? _h : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('refresh'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_j = typeof refresh_token_dto_1.RefreshTokenDto !== "undefined" && refresh_token_dto_1.RefreshTokenDto) === "function" ? _j : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refreshTokens", null);
__decorate([
    (0, common_1.Put)('change-password'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_k = typeof changePassword_dto_1.ChangePasswordDto !== "undefined" && changePassword_dto_1.ChangePasswordDto) === "function" ? _k : Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
__decorate([
    (0, common_1.Post)('forget-password'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_l = typeof forget_password_dto_1.ForgetPasswordDto !== "undefined" && forget_password_dto_1.ForgetPasswordDto) === "function" ? _l : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "forgotPassword", null);
__decorate([
    (0, common_1.Post)('reset-password'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_m = typeof reset_password_dto_1.ResetPasswordDto !== "undefined" && reset_password_dto_1.ResetPasswordDto) === "function" ? _m : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Post)('logout'),
    __param(0, (0, common_1.Headers)('authorization')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Put)(':id/role'),
    (0, swagger_1.ApiOperation)({ summary: 'Update user role' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_o = typeof Role_enum_1.Role !== "undefined" && Role_enum_1.Role) === "function" ? _o : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updateUserRole", null);
__decorate([
    (0, common_1.Put)(':id/toggle-activation'),
    (0, swagger_1.ApiOperation)({ summary: 'Toggle user activation status' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "toggleUserActivation", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update user details' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_p = typeof updateUser_dto_1.updateUserDto !== "undefined" && updateUser_dto_1.updateUserDto) === "function" ? _p : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updateUser", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete user' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "deleteUser", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [typeof (_a = typeof auth_service_1.AuthService !== "undefined" && auth_service_1.AuthService) === "function" ? _a : Object])
], AuthController);


/***/ }),

/***/ "./apps/gateway/src/auth/auth.module.ts":
/*!**********************************************!*\
  !*** ./apps/gateway/src/auth/auth.module.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const auth_service_1 = __webpack_require__(/*! ./auth.service */ "./apps/gateway/src/auth/auth.service.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const mail_service_1 = __webpack_require__(/*! apps/auth/src/users/services/mail.service */ "./apps/auth/src/users/services/mail.service.ts");
const auth_controller_1 = __webpack_require__(/*! ./auth.controller */ "./apps/gateway/src/auth/auth.controller.ts");
const auth_guard_1 = __webpack_require__(/*! ../guards/auth.guard */ "./apps/gateway/src/guards/auth.guard.ts");
const roles_guard_1 = __webpack_require__(/*! ../guards/roles.guard */ "./apps/gateway/src/guards/roles.guard.ts");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const secret = configService.get('SECRET');
                    if (!secret) {
                        throw new Error('JWT SECRET is not defined in environment variables');
                    }
                    return {
                        secret: secret,
                        signOptions: { expiresIn: '1h' },
                    };
                },
            }),
            microservices_1.ClientsModule.register([
                {
                    name: 'AUTH_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'auth_queue',
                        queueOptions: {
                            durable: true
                        },
                    },
                },
            ]),
            database_1.DatabaseModule,
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [auth_service_1.AuthService, jwt_1.JwtService, auth_guard_1.AuthGuard, roles_guard_1.RoleGuard, mail_service_1.MailService],
    })
], AuthModule);


/***/ }),

/***/ "./apps/gateway/src/auth/auth.service.ts":
/*!***********************************************!*\
  !*** ./apps/gateway/src/auth/auth.service.ts ***!
  \***********************************************/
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
exports.AuthService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
let AuthService = class AuthService {
    authClient;
    jwtService;
    constructor(authClient, jwtService) {
        this.authClient = authClient;
        this.jwtService = jwtService;
    }
    async registerEmployee(createUserDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'register_employee' }, createUserDto));
    }
    async registerAdmin(createUserDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'register_admin' }, createUserDto));
    }
    async registerQualityManager(createUserDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'register_QualityManager' }, createUserDto));
    }
    async registerAuditor(createUserDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'register_Auditor' }, createUserDto));
    }
    async registerTechManager(createUserDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'register_tech_manager' }, createUserDto));
    }
    async registerTopManagement(createUserDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'register_top_management' }, createUserDto));
    }
    async verifyEmail(verifyEmailDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'verify_email' }, verifyEmailDto));
    }
    async getAllUsers() {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'get_all_users' }, {}));
            if (!response) {
                throw new common_1.NotFoundException('No users found');
            }
            return response;
        }
        catch (error) {
            console.error('Error fetching all users:', error);
            throw error;
        }
    }
    async getUserCount() {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'get_user_count' }, {}));
    }
    async getUserById(id) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'get_user_by_id' }, id));
    }
    async login(loginUserDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'login_user' }, loginUserDto));
    }
    async refreshTokens(refreshTokenDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'refresh_tokens' }, refreshTokenDto.refreshToken));
    }
    async changePassword(changePasswordDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'change_password' }, changePasswordDto));
    }
    async forgotPassword(forgotPasswordDto) {
        console.log('Sending forgot password request to auth service');
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'forget_password' }, forgotPasswordDto.email));
    }
    async resetPassword(resetPasswordDto) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'reset_password' }, resetPasswordDto));
    }
    async logout(token) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'logout' }, { token }));
    }
    async searchUsers(searchTerm) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'search_users' }, searchTerm));
    }
    async getUserDetails(userId) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'get_user_details' }, userId));
    }
    async updateUserRole(userId, newRole) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'update_user_role' }, {
            userId,
            newRole
        }));
    }
    async toggleActivation(userId, isActive) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'toggle_activation' }, {
            userId,
            isActive
        }));
    }
    async updateUser(userId, updateData) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'update_user' }, {
            userId,
            updateData
        }));
    }
    async deleteUser(userId) {
        return (0, rxjs_1.firstValueFrom)(this.authClient.send({ cmd: 'delete_user' }, userId));
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('AUTH_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object, typeof (_b = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _b : Object])
], AuthService);


/***/ }),

/***/ "./apps/gateway/src/chatbot/chatbot.controller.ts":
/*!********************************************************!*\
  !*** ./apps/gateway/src/chatbot/chatbot.controller.ts ***!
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
exports.ChatbotController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const chatbot_service_1 = __webpack_require__(/*! ./chatbot.service */ "./apps/gateway/src/chatbot/chatbot.service.ts");
const franc_1 = __webpack_require__(/*! franc */ "franc");
let ChatbotController = class ChatbotController {
    chatbotService;
    constructor(chatbotService) {
        this.chatbotService = chatbotService;
    }
    async askChatbot(question) {
        const detectedLang = (0, franc_1.franc)(question || '');
        console.log('API Gateway: Received chat request on /chat:', question, 'Detected language:', detectedLang);
        const response = await this.chatbotService.getChatResponse(question, detectedLang);
        return response;
    }
};
exports.ChatbotController = ChatbotController;
__decorate([
    (0, common_1.Post)('chat'),
    __param(0, (0, common_1.Body)('question')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", typeof (_b = typeof Promise !== "undefined" && Promise) === "function" ? _b : Object)
], ChatbotController.prototype, "askChatbot", null);
exports.ChatbotController = ChatbotController = __decorate([
    (0, common_1.Controller)('chatbot'),
    __metadata("design:paramtypes", [typeof (_a = typeof chatbot_service_1.ChatbotService !== "undefined" && chatbot_service_1.ChatbotService) === "function" ? _a : Object])
], ChatbotController);


/***/ }),

/***/ "./apps/gateway/src/chatbot/chatbot.module.ts":
/*!****************************************************!*\
  !*** ./apps/gateway/src/chatbot/chatbot.module.ts ***!
  \****************************************************/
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
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const chatbot_service_1 = __webpack_require__(/*! ./chatbot.service */ "./apps/gateway/src/chatbot/chatbot.service.ts");
const chatbot_controller_1 = __webpack_require__(/*! ./chatbot.controller */ "./apps/gateway/src/chatbot/chatbot.controller.ts");
let ChatbotModule = class ChatbotModule {
};
exports.ChatbotModule = ChatbotModule;
exports.ChatbotModule = ChatbotModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([
                {
                    name: 'CHATBOT_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'chatbot_queue',
                        queueOptions: { durable: true },
                    },
                },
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
        controllers: [chatbot_controller_1.ChatbotController],
        providers: [chatbot_service_1.ChatbotService],
        exports: [chatbot_service_1.ChatbotService],
    })
], ChatbotModule);


/***/ }),

/***/ "./apps/gateway/src/chatbot/chatbot.service.ts":
/*!*****************************************************!*\
  !*** ./apps/gateway/src/chatbot/chatbot.service.ts ***!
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
exports.ChatbotService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let ChatbotService = class ChatbotService {
    chatbotClient;
    constructor(chatbotClient) {
        this.chatbotClient = chatbotClient;
    }
    async getChatResponse(question, language) {
        return (0, rxjs_1.firstValueFrom)(this.chatbotClient.send({ cmd: 'ask_chatbot' }, { question, language }));
    }
};
exports.ChatbotService = ChatbotService;
exports.ChatbotService = ChatbotService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('CHATBOT_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], ChatbotService);


/***/ }),

/***/ "./apps/gateway/src/documents/documents.controller.ts":
/*!************************************************************!*\
  !*** ./apps/gateway/src/documents/documents.controller.ts ***!
  \************************************************************/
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
exports.DocumentsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const documents_service_1 = __webpack_require__(/*! ./documents.service */ "./apps/gateway/src/documents/documents.service.ts");
const platform_express_1 = __webpack_require__(/*! @nestjs/platform-express */ "@nestjs/platform-express");
const auth_guard_1 = __webpack_require__(/*! ../guards/auth.guard */ "./apps/gateway/src/guards/auth.guard.ts");
let DocumentsController = class DocumentsController {
    documentsService;
    constructor(documentsService) {
        this.documentsService = documentsService;
    }
    uploadFile(file) {
        return this.documentsService.uploadFile(file);
    }
    getAllFiles() {
        return this.documentsService.getAllFiles();
    }
    getFileInfo(id) {
        return this.documentsService.getFileInfo(id);
    }
    downloadFile(id) {
        return this.documentsService.downloadFile(id);
    }
    updateFile(id, req, file) {
        return this.documentsService.updateFile(id, file, req.user);
    }
    deleteFile(id) {
        return this.documentsService.deleteFile(id);
    }
};
exports.DocumentsController = DocumentsController;
__decorate([
    (0, common_1.Post)('upload'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file')),
    __param(0, (0, common_1.UploadedFile)(new common_1.ParseFilePipe({
        validators: [
            new common_1.MaxFileSizeValidator({ maxSize: 100 * 1024 * 1024 }),
            new common_1.FileTypeValidator({
                fileType: /(word|excel|powerpoint|pdf|msword|vnd\.openxmlformats-officedocument\..*)/,
            }),
        ],
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof Express !== "undefined" && (_b = Express.Multer) !== void 0 && _b.File) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "uploadFile", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "getAllFiles", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "getFileInfo", null);
__decorate([
    (0, common_1.Get)('download/:id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "downloadFile", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file')),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.UploadedFile)(new common_1.ParseFilePipe({
        validators: [
            new common_1.MaxFileSizeValidator({ maxSize: 100 * 1024 * 1024 }),
        ],
        fileIsRequired: true,
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, typeof (_e = typeof Express !== "undefined" && (_d = Express.Multer) !== void 0 && _d.File) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "updateFile", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "deleteFile", null);
exports.DocumentsController = DocumentsController = __decorate([
    (0, common_1.Controller)('documents'),
    __metadata("design:paramtypes", [typeof (_a = typeof documents_service_1.DocumentsService !== "undefined" && documents_service_1.DocumentsService) === "function" ? _a : Object])
], DocumentsController);


/***/ }),

/***/ "./apps/gateway/src/documents/documents.module.ts":
/*!********************************************************!*\
  !*** ./apps/gateway/src/documents/documents.module.ts ***!
  \********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DocumentsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const documents_service_1 = __webpack_require__(/*! ./documents.service */ "./apps/gateway/src/documents/documents.service.ts");
const documents_controller_1 = __webpack_require__(/*! ./documents.controller */ "./apps/gateway/src/documents/documents.controller.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
const auth_guard_1 = __webpack_require__(/*! ../guards/auth.guard */ "./apps/gateway/src/guards/auth.guard.ts");
const roles_guard_1 = __webpack_require__(/*! ../guards/roles.guard */ "./apps/gateway/src/guards/roles.guard.ts");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
let DocumentsModule = class DocumentsModule {
};
exports.DocumentsModule = DocumentsModule;
exports.DocumentsModule = DocumentsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([
                {
                    name: 'REPORT_SERVICE',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [
                            process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672',
                        ],
                        queue: 'report_queue',
                        queueOptions: {
                            durable: true,
                        },
                    },
                },
            ]),
        ],
        controllers: [documents_controller_1.DocumentsController],
        providers: [
            documents_service_1.DocumentsService,
            azure_blob_service_1.AzureStorageService,
            auth_guard_1.AuthGuard,
            roles_guard_1.RoleGuard, jwt_1.JwtService
        ],
    })
], DocumentsModule);


/***/ }),

/***/ "./apps/gateway/src/documents/documents.service.ts":
/*!*********************************************************!*\
  !*** ./apps/gateway/src/documents/documents.service.ts ***!
  \*********************************************************/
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
exports.DocumentsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let DocumentsService = class DocumentsService {
    client;
    azureStorageService;
    constructor(client, azureStorageService) {
        this.client = client;
        this.azureStorageService = azureStorageService;
    }
    async uploadFile(file) {
        const payload = {
            file: {
                originalname: file.originalname,
                mimetype: file.mimetype,
                buffer: file.buffer,
                size: file.size,
            },
        };
        return (0, rxjs_1.firstValueFrom)(this.client.send({ cmd: 'upload_document' }, payload));
    }
    getAllFiles() {
        return (0, rxjs_1.firstValueFrom)(this.client.send({ cmd: 'get_all_files' }, {}));
    }
    getFileInfo(id) {
        return (0, rxjs_1.firstValueFrom)(this.client.send({ cmd: 'get_file_info' }, id));
    }
    downloadFile(id) {
        return (0, rxjs_1.firstValueFrom)(this.client.send({ cmd: 'download_file' }, id));
    }
    updateFile(id, file, user) {
        const payload = {
            fileId: id,
            file,
            userId: user.id,
            userName: user.name,
        };
        return (0, rxjs_1.firstValueFrom)(this.client.send({ cmd: 'update_file' }, payload));
    }
    deleteFile(id) {
        return (0, rxjs_1.firstValueFrom)(this.client.send({ cmd: 'delete_file' }, id));
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('REPORT_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object, typeof (_b = typeof azure_blob_service_1.AzureStorageService !== "undefined" && azure_blob_service_1.AzureStorageService) === "function" ? _b : Object])
], DocumentsService);


/***/ }),

/***/ "./apps/gateway/src/event/event.controller.ts":
/*!****************************************************!*\
  !*** ./apps/gateway/src/event/event.controller.ts ***!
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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EventController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const event_service_1 = __webpack_require__(/*! ./event.service */ "./apps/gateway/src/event/event.service.ts");
const create_event_dto_1 = __webpack_require__(/*! apps/event/src/dtos/create-event.dto */ "./apps/event/src/dtos/create-event.dto.ts");
let EventController = class EventController {
    eventService;
    constructor(eventService) {
        this.eventService = eventService;
    }
    create(createEventDto) {
        return this.eventService.create(createEventDto);
    }
    findAll() {
        return this.eventService.findAll();
    }
    update(id, updateEventDto) {
        return this.eventService.update(id, updateEventDto);
    }
    remove(id) {
        return this.eventService.remove(id);
    }
};
exports.EventController = EventController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_event_dto_1.CreateEventDto !== "undefined" && create_event_dto_1.CreateEventDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], EventController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EventController.prototype, "findAll", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], EventController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EventController.prototype, "remove", null);
exports.EventController = EventController = __decorate([
    (0, common_1.Controller)('event'),
    __metadata("design:paramtypes", [typeof (_a = typeof event_service_1.EventService !== "undefined" && event_service_1.EventService) === "function" ? _a : Object])
], EventController);


/***/ }),

/***/ "./apps/gateway/src/event/event.module.ts":
/*!************************************************!*\
  !*** ./apps/gateway/src/event/event.module.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EventModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const event_service_1 = __webpack_require__(/*! ./event.service */ "./apps/gateway/src/event/event.service.ts");
const event_controller_1 = __webpack_require__(/*! ./event.controller */ "./apps/gateway/src/event/event.controller.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
let EventModule = class EventModule {
};
exports.EventModule = EventModule;
exports.EventModule = EventModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const secret = configService.get('SECRET');
                    if (!secret) {
                        throw new Error('JWT SECRET is not defined in environment variables');
                    }
                    return {
                        secret: secret,
                        signOptions: { expiresIn: '1h' },
                    };
                },
            }),
            microservices_1.ClientsModule.register([
                {
                    name: 'EVENT_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'event_queue',
                        queueOptions: {
                            noAck: false,
                            durable: true
                        },
                    },
                },
            ]),
            database_1.DatabaseModule,
        ],
        controllers: [event_controller_1.EventController],
        providers: [event_service_1.EventService],
    })
], EventModule);


/***/ }),

/***/ "./apps/gateway/src/event/event.service.ts":
/*!*************************************************!*\
  !*** ./apps/gateway/src/event/event.service.ts ***!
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EventService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let EventService = class EventService {
    eventClient;
    constructor(eventClient) {
        this.eventClient = eventClient;
    }
    async create(createEventDto) {
        return (0, rxjs_1.firstValueFrom)(this.eventClient.send({ cmd: 'create_event' }, { createEventDto }));
    }
    async findAll() {
        return (0, rxjs_1.firstValueFrom)(this.eventClient.send({ cmd: 'get_all_events' }, {}));
    }
    async update(id, updateEventDto) {
        return (0, rxjs_1.firstValueFrom)(this.eventClient.send({ cmd: 'update_event' }, { id, updateEventDto }));
    }
    async remove(id) {
        return (0, rxjs_1.firstValueFrom)(this.eventClient.send({ cmd: 'delete_event' }, { id }));
    }
};
exports.EventService = EventService;
exports.EventService = EventService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('EVENT_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], EventService);


/***/ }),

/***/ "./apps/gateway/src/guards/auth.guard.ts":
/*!***********************************************!*\
  !*** ./apps/gateway/src/guards/auth.guard.ts ***!
  \***********************************************/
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
exports.AuthGuard = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
let AuthGuard = class AuthGuard {
    jwtService;
    configService;
    constructor(jwtService, configService) {
        this.jwtService = jwtService;
        this.configService = configService;
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            throw new common_1.UnauthorizedException('Authorization header not found');
        }
        const token = authHeader.replace('Bearer ', '');
        if (!token) {
            throw new common_1.UnauthorizedException('Token not found');
        }
        try {
            const secret = this.configService.get('SECRET');
            if (!secret) {
                throw new Error('JWT secret is not configured');
            }
            const user = this.jwtService.verify(token, { secret });
            request.user = user;
            return true;
        }
        catch (error) {
            console.error('JWT Verification Error:', error.message);
            throw new common_1.UnauthorizedException('Invalid token');
        }
    }
};
exports.AuthGuard = AuthGuard;
exports.AuthGuard = AuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object])
], AuthGuard);


/***/ }),

/***/ "./apps/gateway/src/guards/roles.guard.ts":
/*!************************************************!*\
  !*** ./apps/gateway/src/guards/roles.guard.ts ***!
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RoleGuard = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const common_2 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
let RoleGuard = class RoleGuard {
    reflector;
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const roles = this.reflector.get('roles', context.getHandler());
        if (!roles) {
            return true;
        }
        const user = request.user;
        console.log('🔍 Rôles requis:', roles);
        console.log('🔍 Rôle de l\'utilisateur:', user?.role);
        if (!user || !roles.includes(user.role)) {
            console.log('⛔ Accès refusé - Rôle insuffisant');
            throw new common_2.ForbiddenException('Insufficient permissions');
        }
        console.log('✅ Accès autorisé pour le rôle:', user.role);
        return true;
    }
};
exports.RoleGuard = RoleGuard;
exports.RoleGuard = RoleGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _a : Object])
], RoleGuard);


/***/ }),

/***/ "./apps/gateway/src/ingestion/ingestion.controller.ts":
/*!************************************************************!*\
  !*** ./apps/gateway/src/ingestion/ingestion.controller.ts ***!
  \************************************************************/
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
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IngestionController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const ingestion_service_1 = __webpack_require__(/*! ./ingestion.service */ "./apps/gateway/src/ingestion/ingestion.service.ts");
const ingest_document_dto_1 = __webpack_require__(/*! apps/ingestion/src/dtos/ingest-document.dto */ "./apps/ingestion/src/dtos/ingest-document.dto.ts");
const ingest_files_dto_1 = __webpack_require__(/*! apps/ingestion/src/dtos/ingest-files.dto */ "./apps/ingestion/src/dtos/ingest-files.dto.ts");
const platform_express_1 = __webpack_require__(/*! @nestjs/platform-express */ "@nestjs/platform-express");
let IngestionController = IngestionController_1 = class IngestionController {
    ingestionApiService;
    logger = new common_1.Logger(IngestionController_1.name);
    constructor(ingestionApiService) {
        this.ingestionApiService = ingestionApiService;
    }
    async uploadAndIngestFiles(files, body) {
        this.logger.log(`Received request to /ingest/upload. Files count: ${files ? files.length : 0}. Body keys: ${Object.keys(body).join(', ')}`);
        if (!files || files.length === 0) {
            this.logger.warn('No files uploaded with the request.');
            throw new common_1.BadRequestException('At least one file is required for upload.');
        }
        const containerNameFromBody = body.containerName || 'test-container';
        const metadata = {};
        for (const key in body) {
            if (key.startsWith('metadata[') && key.endsWith(']')) {
                const metadataKey = key.substring(9, key.length - 1);
                metadata[metadataKey] = body[key];
            }
        }
        this.logger.log('Parsed metadata from body:', JSON.stringify(metadata));
        const uploadPayload = {
            containerName: containerNameFromBody,
            metadata,
        };
        const result = await this.ingestionApiService.uploadFiles(files, uploadPayload);
        if (!result.success) {
            this.logger.error(`File upload and ingestion failed. Error: ${result.error}`);
            const status = result.error.includes('AuthenticationFailed')
                ? common_1.HttpStatus.UNAUTHORIZED
                : result.error.includes('Invalid container name')
                    ? common_1.HttpStatus.BAD_REQUEST
                    : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
            throw new common_1.HttpException({
                status,
                error: result.error || 'Failed to upload and ingest files.',
                details: result.uploadedFiles,
            }, status);
        }
        this.logger.log(`Files uploaded and ingestion initiated: ${JSON.stringify(result)}`);
        return {
            message: 'Files uploaded to Azure and ingestion process initiated successfully.',
            ...result,
        };
    }
    async ingestDocument(payload) {
        this.logger.log('Received request to /ingest/document');
        return this.ingestionApiService.ingestDocument(payload);
    }
    async ingestFilesFromAzure(payload) {
        this.logger.log('Received request to /ingest/files-from-azure');
        return this.ingestionApiService.ingestFiles(payload);
    }
    async getCollections() {
        this.logger.log('Received request to /ingest/collections');
        return this.ingestionApiService.listCollections();
    }
    async getCollectionContent(collectionName, limit, offset) {
        this.logger.log(`Received request to /ingest/collection-content for collection: ${collectionName || 'default'}, limit=${limit || 'default'}, offset=${offset || 'default'}`);
        const parsedLimit = limit ? parseInt(limit) : undefined;
        const parsedOffset = offset ? parseInt(offset) : undefined;
        if (parsedLimit !== undefined && (isNaN(parsedLimit) || parsedLimit < 1)) {
            throw new common_1.BadRequestException('Limit must be a positive integer');
        }
        if (parsedOffset !== undefined && (isNaN(parsedOffset) || parsedOffset < 0)) {
            throw new common_1.BadRequestException('Offset must be a non-negative integer');
        }
        return this.ingestionApiService.getCollectionContent(collectionName, parsedLimit, parsedOffset);
    }
    async deleteCollectionContent(payload) {
        this.logger.log(`Received request to /ingest/delete-collection-content for collection: ${payload.collectionName || 'default'}`);
        const result = await this.ingestionApiService.deleteCollectionContent(payload.collectionName);
        if (!result.success) {
            this.logger.error(`Failed to delete collection content: ${result.error}`);
            throw new common_1.HttpException({
                status: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
                error: result.error || 'Failed to delete collection content.',
            }, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        this.logger.log(`Collection content deleted successfully: ${JSON.stringify(result)}`);
        return {
            message: `Content of collection "${payload.collectionName || 'my_rag_free_collection'}" deleted successfully.`,
            ...result,
        };
    }
};
exports.IngestionController = IngestionController;
__decorate([
    (0, common_1.Post)('upload'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10)),
    __param(0, (0, common_1.UploadedFiles)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof Array !== "undefined" && Array) === "function" ? _b : Object, typeof (_c = typeof Record !== "undefined" && Record) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "uploadAndIngestFiles", null);
__decorate([
    (0, common_1.Post)('document'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof ingest_document_dto_1.IngestDocumentDto !== "undefined" && ingest_document_dto_1.IngestDocumentDto) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "ingestDocument", null);
__decorate([
    (0, common_1.Post)('files-from-azure'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof ingest_files_dto_1.IngestFilesDto !== "undefined" && ingest_files_dto_1.IngestFilesDto) === "function" ? _e : Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "ingestFilesFromAzure", null);
__decorate([
    (0, common_1.Get)('collections'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "getCollections", null);
__decorate([
    (0, common_1.Get)('collection-content'),
    __param(0, (0, common_1.Query)('collectionName')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('offset')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "getCollectionContent", null);
__decorate([
    (0, common_1.Post)('delete-collection-content'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "deleteCollectionContent", null);
exports.IngestionController = IngestionController = IngestionController_1 = __decorate([
    (0, common_1.Controller)('ingest'),
    __metadata("design:paramtypes", [typeof (_a = typeof ingestion_service_1.IngestionService !== "undefined" && ingestion_service_1.IngestionService) === "function" ? _a : Object])
], IngestionController);


/***/ }),

/***/ "./apps/gateway/src/ingestion/ingestion.module.ts":
/*!********************************************************!*\
  !*** ./apps/gateway/src/ingestion/ingestion.module.ts ***!
  \********************************************************/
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
const ingestion_service_1 = __webpack_require__(/*! ./ingestion.service */ "./apps/gateway/src/ingestion/ingestion.service.ts");
const ingestion_controller_1 = __webpack_require__(/*! ./ingestion.controller */ "./apps/gateway/src/ingestion/ingestion.controller.ts");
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
        exports: [ingestion_service_1.IngestionService],
    })
], IngestionModule);


/***/ }),

/***/ "./apps/gateway/src/ingestion/ingestion.service.ts":
/*!*********************************************************!*\
  !*** ./apps/gateway/src/ingestion/ingestion.service.ts ***!
  \*********************************************************/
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
var IngestionService_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IngestionService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
const storage_blob_1 = __webpack_require__(/*! @azure/storage-blob */ "@azure/storage-blob");
let IngestionService = IngestionService_1 = class IngestionService {
    ingestionClient;
    logger = new common_1.Logger(IngestionService_1.name + " (Gateway)");
    containerClient;
    fixedContainerName;
    constructor(ingestionClient) {
        this.ingestionClient = ingestionClient;
        const AZURE_STORAGE_SAS_URL = process.env.AZURE_STORAGE_SAS_URL;
        this.logger.log(`Attempting to initialize ContainerClient with AZURE_STORAGE_SAS_URL: ${AZURE_STORAGE_SAS_URL ? 'provided' : 'MISSING'}`);
        if (!AZURE_STORAGE_SAS_URL) {
            this.logger.error('AZURE_STORAGE_SAS_URL environment variable is not set.');
            throw new Error('AZURE_STORAGE_SAS_URL is required.');
        }
        try {
            this.containerClient = new storage_blob_1.ContainerClient(AZURE_STORAGE_SAS_URL);
            const urlPath = new URL(AZURE_STORAGE_SAS_URL).pathname;
            this.fixedContainerName = urlPath.substring(urlPath.lastIndexOf('/') + 1);
            this.logger.log(`ContainerClient initialized for container "${this.fixedContainerName}" in Gateway.`);
        }
        catch (error) {
            this.logger.error(`Error initializing ContainerClient with URL "${AZURE_STORAGE_SAS_URL}": ${error.message}`);
            throw new Error(`AZURE_STORAGE_SAS_URL is invalid: ${error.message}`);
        }
    }
    async ingestDocument(payload) {
        this.logger.log('GW: Sending ingest_document command');
        return (0, rxjs_1.firstValueFrom)(this.ingestionClient.send({ cmd: 'ingest_document' }, payload));
    }
    async ingestFiles(payload) {
        this.logger.log('GW: Sending ingest_files command with payload:', JSON.stringify(payload));
        if (payload.containerName !== this.fixedContainerName) {
            this.logger.warn(`GW: Provided container "${payload.containerName}" ignored; using fixed container "${this.fixedContainerName}".`);
            payload.containerName = this.fixedContainerName;
        }
        return (0, rxjs_1.firstValueFrom)(this.ingestionClient.send({ cmd: 'ingest_files' }, payload));
    }
    async uploadFiles(files, payload) {
        const uploadedFiles = [];
        this.logger.log(`GW: Uploading ${files.length} files to container "${this.fixedContainerName}"`);
        try {
            if (payload.containerName !== this.fixedContainerName) {
                this.logger.warn(`GW: Provided container "${payload.containerName}" ignored; using fixed container "${this.fixedContainerName}".`);
            }
            for (const file of files) {
                const safeOriginalName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
                const blobName = `${Date.now()}-${safeOriginalName}`;
                this.logger.log(`GW: Uploading file: ${file.originalname} as ${blobName} (Size: ${file.size} bytes)`);
                const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
                const uploadResponse = await blockBlobClient.upload(file.buffer, file.size, {
                    metadata: { originalname: file.originalname, ...payload.metadata },
                });
                this.logger.log(`GW: File ${blobName} uploaded. Status: ${uploadResponse._response.status}`);
                uploadedFiles.push(blobName);
            }
            this.logger.log('GW: Files uploaded to Azure. Initiating ingestion for blobs:', uploadedFiles);
            const ingestPayload = {
                containerName: this.fixedContainerName,
                blobNames: uploadedFiles,
                metadata: payload.metadata,
            };
            const ingestionResult = await this.ingestFiles(ingestPayload);
            if (ingestionResult && ingestionResult.success === false) {
                return { success: false, uploadedFiles, error: ingestionResult.error || 'Ingestion failed.' };
            }
            return { success: true, uploadedFiles };
        }
        catch (error) {
            this.logger.error('GW: Error uploading files:', error.message, error.stack);
            const azureErrorCode = error.code || (error.details ? error.details.errorCode : undefined);
            const errorMessage = azureErrorCode ? `${error.message} (Azure Code: ${azureErrorCode})` : error.message;
            return { success: false, uploadedFiles, error: errorMessage };
        }
    }
    async listCollections() {
        this.logger.log('GW: Sending list_collections command');
        return (0, rxjs_1.firstValueFrom)(this.ingestionClient.send({ cmd: 'list_collections' }, {}));
    }
    async getCollectionContent(collectionName, limit = 1000000, offset = 0) {
        this.logger.log(`GW: Sending get_collection_content command with collection: ${collectionName || 'default'}, limit=${limit}, offset=${offset}`);
        return (0, rxjs_1.firstValueFrom)(this.ingestionClient.send({ cmd: 'get_collection_content' }, { collectionName, limit, offset }));
    }
    async searchDocuments(query, k = 5, filter) {
        this.logger.log(`GW: Sending search_documents command with query: ${query}`);
        return (0, rxjs_1.firstValueFrom)(this.ingestionClient.send({ cmd: 'search_documents' }, { query, k, filter }));
    }
    async deleteCollectionContent(collectionName) {
        this.logger.log(`GW: Sending delete_collection_content command for collection: ${collectionName || 'default'}`);
        return (0, rxjs_1.firstValueFrom)(this.ingestionClient.send({ cmd: 'delete_collection_content' }, { collectionName }));
    }
};
exports.IngestionService = IngestionService;
exports.IngestionService = IngestionService = IngestionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('INGESTION_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], IngestionService);


/***/ }),

/***/ "./apps/gateway/src/notifs/notifs.controller.ts":
/*!******************************************************!*\
  !*** ./apps/gateway/src/notifs/notifs.controller.ts ***!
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NotifsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const notifs_service_1 = __webpack_require__(/*! ./notifs.service */ "./apps/gateway/src/notifs/notifs.service.ts");
let NotifsController = class NotifsController {
    notifsService;
    constructor(notifsService) {
        this.notifsService = notifsService;
    }
};
exports.NotifsController = NotifsController;
exports.NotifsController = NotifsController = __decorate([
    (0, common_1.Controller)('notifs'),
    __metadata("design:paramtypes", [typeof (_a = typeof notifs_service_1.NotifsService !== "undefined" && notifs_service_1.NotifsService) === "function" ? _a : Object])
], NotifsController);


/***/ }),

/***/ "./apps/gateway/src/notifs/notifs.module.ts":
/*!**************************************************!*\
  !*** ./apps/gateway/src/notifs/notifs.module.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NotifsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const notifs_service_1 = __webpack_require__(/*! ./notifs.service */ "./apps/gateway/src/notifs/notifs.service.ts");
const notifs_controller_1 = __webpack_require__(/*! ./notifs.controller */ "./apps/gateway/src/notifs/notifs.controller.ts");
let NotifsModule = class NotifsModule {
};
exports.NotifsModule = NotifsModule;
exports.NotifsModule = NotifsModule = __decorate([
    (0, common_1.Module)({
        controllers: [notifs_controller_1.NotifsController],
        providers: [notifs_service_1.NotifsService],
    })
], NotifsModule);


/***/ }),

/***/ "./apps/gateway/src/notifs/notifs.service.ts":
/*!***************************************************!*\
  !*** ./apps/gateway/src/notifs/notifs.service.ts ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NotifsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let NotifsService = class NotifsService {
};
exports.NotifsService = NotifsService;
exports.NotifsService = NotifsService = __decorate([
    (0, common_1.Injectable)()
], NotifsService);


/***/ }),

/***/ "./apps/gateway/src/qms_dashboard_api_gateway.module.ts":
/*!**************************************************************!*\
  !*** ./apps/gateway/src/qms_dashboard_api_gateway.module.ts ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GatewayModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const audit_module_1 = __webpack_require__(/*! ./audit/audit.module */ "./apps/gateway/src/audit/audit.module.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const auth_module_1 = __webpack_require__(/*! ./auth/auth.module */ "./apps/gateway/src/auth/auth.module.ts");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const ingestion_module_1 = __webpack_require__(/*! ./ingestion/ingestion.module */ "./apps/gateway/src/ingestion/ingestion.module.ts");
const chatbot_module_1 = __webpack_require__(/*! ./chatbot/chatbot.module */ "./apps/gateway/src/chatbot/chatbot.module.ts");
const event_module_1 = __webpack_require__(/*! ./event/event.module */ "./apps/gateway/src/event/event.module.ts");
const report_module_1 = __webpack_require__(/*! ./report/report.module */ "./apps/gateway/src/report/report.module.ts");
const notifs_module_1 = __webpack_require__(/*! ./notifs/notifs.module */ "./apps/gateway/src/notifs/notifs.module.ts");
const documents_module_1 = __webpack_require__(/*! ./documents/documents.module */ "./apps/gateway/src/documents/documents.module.ts");
let GatewayModule = class GatewayModule {
};
exports.GatewayModule = GatewayModule;
exports.GatewayModule = GatewayModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            audit_module_1.AuditModule, database_1.DatabaseModule, auth_module_1.AuthModule, ingestion_module_1.IngestionModule, chatbot_module_1.ChatbotModule, event_module_1.EventModule, report_module_1.ReportModule, notifs_module_1.NotifsModule, documents_module_1.DocumentsModule
        ],
        controllers: [],
        providers: [],
    })
], GatewayModule);


/***/ }),

/***/ "./apps/gateway/src/report/report.controller.ts":
/*!******************************************************!*\
  !*** ./apps/gateway/src/report/report.controller.ts ***!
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
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const express_1 = __webpack_require__(/*! express */ "express");
const report_service_1 = __webpack_require__(/*! ./report.service */ "./apps/gateway/src/report/report.service.ts");
let ReportController = class ReportController {
    reportService;
    constructor(reportService) {
        this.reportService = reportService;
    }
    generateComplianceReport(payload, res) {
        this.reportService.generateComplianceReport(payload);
        res.status(common_1.HttpStatus.ACCEPTED).json({
            message: 'La génération du rapport de conformité a été lancée.',
        });
    }
    generateNonConformityReport(payload, res) {
        this.reportService.generateNonConformityReport(payload);
        res.status(common_1.HttpStatus.ACCEPTED).json({
            message: 'La génération du rapport de non-conformité a été lancée.',
        });
    }
    async findAllReports() {
        return this.reportService.findAllReports();
    }
    async downloadPdf(payload, res) {
        const fileData = await this.reportService.downloadGeneratedPdf(payload);
        const buffer = Buffer.from(fileData.buffer.data);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${fileData.originalName}"`);
        return new common_1.StreamableFile(buffer);
    }
    async downloadExistingReport(id, res) {
        const fileData = await this.reportService.downloadReport(id);
        const buffer = Buffer.from(fileData.buffer.data);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${fileData.originalName}"`);
        return new common_1.StreamableFile(buffer);
    }
    async deleteReport(id) {
        return this.reportService.deleteReport(id);
    }
};
exports.ReportController = ReportController;
__decorate([
    (0, common_1.Post)('compliance'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_b = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "generateComplianceReport", null);
__decorate([
    (0, common_1.Post)('non-conformity'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_c = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "generateNonConformityReport", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "findAllReports", null);
__decorate([
    (0, common_1.Post)('download'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_d = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "downloadPdf", null);
__decorate([
    (0, common_1.Get)(':id/download'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_e = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _e : Object]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "downloadExistingReport", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "deleteReport", null);
exports.ReportController = ReportController = __decorate([
    (0, common_1.Controller)('reports'),
    __metadata("design:paramtypes", [typeof (_a = typeof report_service_1.ReportService !== "undefined" && report_service_1.ReportService) === "function" ? _a : Object])
], ReportController);


/***/ }),

/***/ "./apps/gateway/src/report/report.module.ts":
/*!**************************************************!*\
  !*** ./apps/gateway/src/report/report.module.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const report_service_1 = __webpack_require__(/*! ./report.service */ "./apps/gateway/src/report/report.service.ts");
const report_controller_1 = __webpack_require__(/*! ./report.controller */ "./apps/gateway/src/report/report.controller.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const report_schema_1 = __webpack_require__(/*! apps/report/src/Schemas/report.schema */ "./apps/report/src/Schemas/report.schema.ts");
let ReportModule = class ReportModule {
};
exports.ReportModule = ReportModule;
exports.ReportModule = ReportModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: report_schema_1.Report.name, schema: report_schema_1.ReportSchema }]),
            microservices_1.ClientsModule.register([
                {
                    name: 'REPORT_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'report_queue',
                        queueOptions: {
                            durable: true,
                        },
                    },
                },
            ]),
        ],
        controllers: [report_controller_1.ReportController],
        providers: [report_service_1.ReportService],
    })
], ReportModule);


/***/ }),

/***/ "./apps/gateway/src/report/report.service.ts":
/*!***************************************************!*\
  !*** ./apps/gateway/src/report/report.service.ts ***!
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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let ReportService = class ReportService {
    reportClient;
    constructor(reportClient) {
        this.reportClient = reportClient;
    }
    generateComplianceReport(payload) {
        this.reportClient.emit({ cmd: 'generate_compliance_report' }, payload);
    }
    generateNonConformityReport(payload) {
        this.reportClient.emit({ cmd: 'generate_non_conformity_report' }, payload);
    }
    async findAllReports() {
        return (0, rxjs_1.firstValueFrom)(this.reportClient.send({ cmd: 'find_all_reports' }, {}));
    }
    async downloadGeneratedPdf(payload) {
        return (0, rxjs_1.firstValueFrom)(this.reportClient.send({ cmd: 'generate_and_return_pdf' }, payload));
    }
    async downloadReport(id) {
        return (0, rxjs_1.firstValueFrom)(this.reportClient.send({ cmd: 'download_report' }, { id }));
    }
    async deleteReport(id) {
        return (0, rxjs_1.firstValueFrom)(this.reportClient.send({ cmd: 'delete_report' }, { id }));
    }
};
exports.ReportService = ReportService;
exports.ReportService = ReportService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('REPORT_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], ReportService);


/***/ }),

/***/ "./apps/ingestion/src/dtos/ingest-document.dto.ts":
/*!********************************************************!*\
  !*** ./apps/ingestion/src/dtos/ingest-document.dto.ts ***!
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

/***/ "./apps/ingestion/src/dtos/ingest-files.dto.ts":
/*!*****************************************************!*\
  !*** ./apps/ingestion/src/dtos/ingest-files.dto.ts ***!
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

/***/ "./apps/report/src/Schemas/report.schema.ts":
/*!**************************************************!*\
  !*** ./apps/report/src/Schemas/report.schema.ts ***!
  \**************************************************/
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
exports.ReportSchema = exports.Report = exports.ReportType = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
var ReportType;
(function (ReportType) {
    ReportType["COMPLIANCE_CHECKLIST"] = "ComplianceChecklist";
    ReportType["NON_CONFORMITY"] = "NonConformity";
    ReportType["OTHERS"] = "Others";
})(ReportType || (exports.ReportType = ReportType = {}));
let Report = class Report extends mongoose_2.Document {
    name;
    type;
    standardName;
    downloadUrl;
    blobName;
};
exports.Report = Report;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ReportType }),
    __metadata("design:type", String)
], Report.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "standardName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "downloadUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "blobName", void 0);
exports.Report = Report = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Report);
exports.ReportSchema = mongoose_1.SchemaFactory.createForClass(Report);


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

/***/ "@nestjs/jwt":
/*!******************************!*\
  !*** external "@nestjs/jwt" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("@nestjs/jwt");

/***/ }),

/***/ "@nestjs/mapped-types":
/*!***************************************!*\
  !*** external "@nestjs/mapped-types" ***!
  \***************************************/
/***/ ((module) => {

module.exports = require("@nestjs/mapped-types");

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

/***/ "@nestjs/platform-express":
/*!*******************************************!*\
  !*** external "@nestjs/platform-express" ***!
  \*******************************************/
/***/ ((module) => {

module.exports = require("@nestjs/platform-express");

/***/ }),

/***/ "@nestjs/swagger":
/*!**********************************!*\
  !*** external "@nestjs/swagger" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("@nestjs/swagger");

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

/***/ "express":
/*!**************************!*\
  !*** external "express" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("express");

/***/ }),

/***/ "express-rate-limit":
/*!*************************************!*\
  !*** external "express-rate-limit" ***!
  \*************************************/
/***/ ((module) => {

module.exports = require("express-rate-limit");

/***/ }),

/***/ "franc":
/*!************************!*\
  !*** external "franc" ***!
  \************************/
/***/ ((module) => {

module.exports = require("franc");

/***/ }),

/***/ "mongoose":
/*!***************************!*\
  !*** external "mongoose" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("mongoose");

/***/ }),

/***/ "nodemailer":
/*!*****************************!*\
  !*** external "nodemailer" ***!
  \*****************************/
/***/ ((module) => {

module.exports = require("nodemailer");

/***/ }),

/***/ "otp-generator":
/*!********************************!*\
  !*** external "otp-generator" ***!
  \********************************/
/***/ ((module) => {

module.exports = require("otp-generator");

/***/ }),

/***/ "rxjs":
/*!***********************!*\
  !*** external "rxjs" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("rxjs");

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
  !*** ./apps/gateway/src/main.ts ***!
  \**********************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const qms_dashboard_api_gateway_module_1 = __webpack_require__(/*! ./qms_dashboard_api_gateway.module */ "./apps/gateway/src/qms_dashboard_api_gateway.module.ts");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const express_rate_limit_1 = __webpack_require__(/*! express-rate-limit */ "express-rate-limit");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
dotenv.config();
async function bootstrap() {
    const app = await core_1.NestFactory.create(qms_dashboard_api_gateway_module_1.GatewayModule);
    app.use((0, express_rate_limit_1.rateLimit)({
        windowMs: 60 * 1000, max: 100,
    }));
    app.enableCors();
    app.useGlobalPipes(new common_1.ValidationPipe());
    const port = 3001;
    await app.listen(port);
    console.log(`🚀 API Gateway is running on http://localhost:${port}`);
    const logger = new common_1.Logger('Bootstrap');
    logger.log(`Starting service on ${port}`);
}
bootstrap();

})();

/******/ })()
;