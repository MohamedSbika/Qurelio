/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/auth/src/auth.controller.ts":
/*!******************************************!*\
  !*** ./apps/auth/src/auth.controller.ts ***!
  \******************************************/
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
exports.AuthController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const auth_service_1 = __webpack_require__(/*! ./auth.service */ "./apps/auth/src/auth.service.ts");
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    getHello() {
        return this.authService.getHello();
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], AuthController.prototype, "getHello", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof auth_service_1.AuthService !== "undefined" && auth_service_1.AuthService) === "function" ? _a : Object])
], AuthController);


/***/ }),

/***/ "./apps/auth/src/auth.module.ts":
/*!**************************************!*\
  !*** ./apps/auth/src/auth.module.ts ***!
  \**************************************/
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
const auth_controller_1 = __webpack_require__(/*! ./auth.controller */ "./apps/auth/src/auth.controller.ts");
const auth_service_1 = __webpack_require__(/*! ./auth.service */ "./apps/auth/src/auth.service.ts");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const users_module_1 = __webpack_require__(/*! ./users/users.module */ "./apps/auth/src/users/users.module.ts");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true
            }),
            database_1.DatabaseModule,
            users_module_1.UsersModule,
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [auth_service_1.AuthService],
    })
], AuthModule);


/***/ }),

/***/ "./apps/auth/src/auth.service.ts":
/*!***************************************!*\
  !*** ./apps/auth/src/auth.service.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let AuthService = class AuthService {
    getHello() {
        return 'Hello World!';
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)()
], AuthService);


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

/***/ "./apps/auth/src/schema/refresh-token.schema.ts":
/*!******************************************************!*\
  !*** ./apps/auth/src/schema/refresh-token.schema.ts ***!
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RefreshTokenSchema = exports.RefreshToken = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
let RefreshToken = class RefreshToken {
    token;
    userId;
    expiryDate;
};
exports.RefreshToken = RefreshToken;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], RefreshToken.prototype, "token", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: 'Users', required: true }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], RefreshToken.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, required: true }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], RefreshToken.prototype, "expiryDate", void 0);
exports.RefreshToken = RefreshToken = __decorate([
    (0, mongoose_1.Schema)({ collection: 'refresh_tokens' })
], RefreshToken);
exports.RefreshTokenSchema = mongoose_1.SchemaFactory.createForClass(RefreshToken);


/***/ }),

/***/ "./apps/auth/src/schema/reset-token.schema.ts":
/*!****************************************************!*\
  !*** ./apps/auth/src/schema/reset-token.schema.ts ***!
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ResetTokenSchema = exports.ResetToken = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
let ResetToken = class ResetToken {
    token;
    userId;
    expiryDate;
};
exports.ResetToken = ResetToken;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], ResetToken.prototype, "token", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: 'Users', required: true }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], ResetToken.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, required: true }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ResetToken.prototype, "expiryDate", void 0);
exports.ResetToken = ResetToken = __decorate([
    (0, mongoose_1.Schema)()
], ResetToken);
exports.ResetTokenSchema = mongoose_1.SchemaFactory.createForClass(ResetToken);


/***/ }),

/***/ "./apps/auth/src/schema/user.schema.ts":
/*!*********************************************!*\
  !*** ./apps/auth/src/schema/user.schema.ts ***!
  \*********************************************/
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

/***/ "./apps/auth/src/users/users.controller.ts":
/*!*************************************************!*\
  !*** ./apps/auth/src/users/users.controller.ts ***!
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
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const users_service_1 = __webpack_require__(/*! ./users.service */ "./apps/auth/src/users/users.service.ts");
const Role_enum_1 = __webpack_require__(/*! ../enums/Role.enum */ "./apps/auth/src/enums/Role.enum.ts");
const createuser_dto_1 = __webpack_require__(/*! ./dtos/createuser.dto */ "./apps/auth/src/users/dtos/createuser.dto.ts");
let UsersController = class UsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    registerEmployee(createUserDto) {
        return this.usersService.register(createUserDto, Role_enum_1.Role.Employee);
    }
    registerQualityManager(createUserDto) {
        return this.usersService.register(createUserDto, Role_enum_1.Role.QualityManager);
    }
    registerAuditor(createUserDto) {
        return this.usersService.register(createUserDto, Role_enum_1.Role.Auditor);
    }
    registerTechManager(createUserDto) {
        return this.usersService.register(createUserDto, Role_enum_1.Role.TechManager);
    }
    registerTopManagement(createUserDto) {
        return this.usersService.register(createUserDto, Role_enum_1.Role.TopManagement);
    }
    verifyEmail({ email, otp }) {
        return this.usersService.verifyEmail(email, otp);
    }
    getAllUsers() {
        return this.usersService.getAllUsers();
    }
    async handleGetUserCount() {
        return await this.usersService.getUserCount();
    }
    findUserById(id) {
        return this.usersService.findUserById(id);
    }
    login(data) {
        return this.usersService.login(data);
    }
    refreshTokens(refreshToken) {
        return this.usersService.refreshTokens(refreshToken);
    }
    changePassword({ email, oldPassword, newPassword }) {
        return this.usersService.changePassword(email, oldPassword, newPassword);
    }
    forgotPassword(email) {
        return this.usersService.forgotPassword(email);
    }
    resetPassword({ newPassword, resetToken }) {
        return this.usersService.resetPassword(newPassword, resetToken);
    }
    async logout(data) {
        console.log('📢 Requête de logout reçue avec userId:', data.userId);
        if (!data.userId) {
            throw new common_1.UnauthorizedException('User ID not found');
        }
        return this.usersService.logout(data.userId);
    }
    async toggleActivation(data) {
        const { userId, isActive } = data;
        if (!userId || typeof isActive !== 'boolean') {
            throw new common_1.BadRequestException('userId and isActive (boolean) are required');
        }
        return this.usersService.toggleActivation(userId, isActive);
    }
    getUserDetails(userId) {
        return this.usersService.getUserDetails(userId);
    }
    updateUserRole(data) {
        return this.usersService.updateUserRole(data.userId, data.newRole);
    }
    searchUsers(searchTerm) {
        return this.usersService.searchUsers(searchTerm);
    }
    updateUser(data) {
        return this.usersService.updateUser(data.userId, data.updateData);
    }
    deleteUser(userId) {
        return this.usersService.deleteUser(userId);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'register_employee' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "registerEmployee", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'register_QualityManager' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "registerQualityManager", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'register_Auditor' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _d : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "registerAuditor", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'register_tech_manager' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "registerTechManager", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'register_top_management' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof createuser_dto_1.createUserDto !== "undefined" && createuser_dto_1.createUserDto) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "registerTopManagement", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'verify_email' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "verifyEmail", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'get_all_users' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getAllUsers", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'get_user_count' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "handleGetUserCount", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'get_user_by_id' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findUserById", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'login_user' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "login", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'refresh_tokens' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "refreshTokens", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'change_password' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "changePassword", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'forget_password' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "forgotPassword", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'reset_password' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "resetPassword", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'logout' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "logout", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'toggle_activation' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "toggleActivation", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'get_user_details' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getUserDetails", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'update_user_role' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "updateUserRole", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'search_users' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "searchUsers", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'update_user' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "updateUser", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'delete_user' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "deleteUser", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _a : Object])
], UsersController);


/***/ }),

/***/ "./apps/auth/src/users/users.module.ts":
/*!*********************************************!*\
  !*** ./apps/auth/src/users/users.module.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const users_service_1 = __webpack_require__(/*! ./users.service */ "./apps/auth/src/users/users.service.ts");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
const mail_service_1 = __webpack_require__(/*! ./services/mail.service */ "./apps/auth/src/users/services/mail.service.ts");
const user_schema_1 = __webpack_require__(/*! ../schema/user.schema */ "./apps/auth/src/schema/user.schema.ts");
const refresh_token_schema_1 = __webpack_require__(/*! ../schema/refresh-token.schema */ "./apps/auth/src/schema/refresh-token.schema.ts");
const reset_token_schema_1 = __webpack_require__(/*! ../schema/reset-token.schema */ "./apps/auth/src/schema/reset-token.schema.ts");
const users_controller_1 = __webpack_require__(/*! ./users.controller */ "./apps/auth/src/users/users.controller.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: user_schema_1.Users.name, schema: user_schema_1.UsersSchema },
                { name: refresh_token_schema_1.RefreshToken.name, schema: refresh_token_schema_1.RefreshTokenSchema },
                { name: reset_token_schema_1.ResetToken.name, schema: reset_token_schema_1.ResetTokenSchema }]),
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            jwt_1.JwtModule.registerAsync({
                global: true,
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: async (configService) => ({
                    secret: configService.get('SECRET'),
                    signOptions: { expiresIn: '1h' },
                }),
            }),
        ],
        controllers: [users_controller_1.UsersController],
        providers: [users_service_1.UsersService, mail_service_1.MailService, jwt_1.JwtService],
    })
], UsersModule);


/***/ }),

/***/ "./apps/auth/src/users/users.service.ts":
/*!**********************************************!*\
  !*** ./apps/auth/src/users/users.service.ts ***!
  \**********************************************/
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
exports.UsersService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const bcrypt = __webpack_require__(/*! bcrypt */ "bcrypt");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const jwt = __webpack_require__(/*! jsonwebtoken */ "jsonwebtoken");
const uuid_1 = __webpack_require__(/*! uuid */ "uuid");
const mail_service_1 = __webpack_require__(/*! ./services/mail.service */ "./apps/auth/src/users/services/mail.service.ts");
const nanoid_1 = __webpack_require__(/*! nanoid */ "nanoid");
const mongoose_1 = __webpack_require__(/*! mongoose */ "mongoose");
const mongoose_2 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const Role_enum_1 = __webpack_require__(/*! ../enums/Role.enum */ "./apps/auth/src/enums/Role.enum.ts");
let UsersService = class UsersService {
    userModel;
    refreshTokenModel;
    resetTokenModel;
    configService;
    mailService;
    constructor(userModel, refreshTokenModel, resetTokenModel, configService, mailService) {
        this.userModel = userModel;
        this.refreshTokenModel = refreshTokenModel;
        this.resetTokenModel = resetTokenModel;
        this.configService = configService;
        this.mailService = mailService;
    }
    async onModuleInit() {
        await this.createStaticAdmin();
    }
    async createStaticAdmin() {
        const adminEmail = this.configService.get('ADMIN_EMAIL');
        const adminPassword = this.configService.get('ADMIN_PASSWORD');
        if (!adminEmail || !adminPassword) {
            console.error('Admin credentials (ADMIN_EMAIL, ADMIN_PASSWORD) not set in environment variables');
            return;
        }
        const existingAdmin = await this.userModel.findOne({ role: Role_enum_1.Role.Admin });
        if (existingAdmin) {
            console.log('Static admin account already exists:', adminEmail);
            return;
        }
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        const adminUser = new this.userModel({
            email: adminEmail,
            firstName: 'Admin',
            lastName: 'User',
            password: hashedPassword,
            role: Role_enum_1.Role.Admin,
            verified: true,
            isActive: true,
        });
        await adminUser.save();
        console.log('Static admin account created successfully:', adminEmail);
    }
    async register(createUserDto, role) {
        if (role === Role_enum_1.Role.Admin) {
            console.log('Admin registration is not allowed');
            throw new common_1.BadRequestException('Cannot register new users as admin');
        }
        const { password, ...rest } = createUserDto;
        const existingUser = await this.userModel.findOne({ email: rest.email });
        if (existingUser) {
            throw new common_1.UnauthorizedException('User already exists');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new this.userModel({
            ...rest,
            password: hashedPassword,
            role,
            verified: false,
            isActive: false,
        });
        await newUser.save();
        await this.mailService.sendOtpEmail(rest.email);
        console.log('OTP sent to email:', rest.email);
        return { message: 'User registered. Please verify your email with the OTP sent.' };
    }
    async verifyEmail(email, otp) {
        const isValid = await this.mailService.verifyOtp(email, otp);
        if (!isValid) {
            throw new common_1.UnauthorizedException('Invalid OTP');
        }
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        await this.userModel.updateOne({ email }, { verified: true });
        return { message: 'Email verified successfully. You can now log in.' };
    }
    async toggleActivation(userId, isActive) {
        if (!mongoose_1.Types.ObjectId.isValid(userId)) {
            throw new common_1.BadRequestException('Invalid user ID');
        }
        const user = await this.userModel.findById(userId);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (user.role === Role_enum_1.Role.Admin) {
            throw new common_1.BadRequestException('Cannot modify admin account activation status');
        }
        await this.userModel.updateOne({ _id: userId }, { isActive });
        return { message: `User account ${isActive ? 'activated' : 'deactivated'} successfully` };
    }
    async getAllUsers() {
        return this.userModel.find().exec();
    }
    async getUserCount() {
        return await this.userModel.countDocuments().exec();
    }
    async findUserById(id) {
        if (!mongoose_1.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid user ID');
        }
        return this.userModel.findOne({ _id: new mongoose_1.Types.ObjectId(id) });
    }
    async login(loginUserDto) {
        const { email, password } = loginUserDto;
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.verified) {
            throw new common_1.UnauthorizedException('Email not verified');
        }
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Email not active');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials: Password not valid');
        }
        if (!(user._id instanceof mongoose_1.Types.ObjectId)) {
            throw new Error('Invalid user ID');
        }
        const token = this.generateJwtToken(email, user.firstName, user.lastName, user.role);
        const refreshToken = (0, uuid_1.v4)();
        await this.storeRefreshToken(refreshToken, user._id);
        return { token, refreshToken, role: user.role };
    }
    generateJwtToken(email, firstName, lastName, role) {
        const payload = { email, firstName, lastName, role };
        const secret = this.configService.get('SECRET');
        console.log('JWT Secret in Usersservice:', secret);
        if (!secret) {
            throw new common_1.InternalServerErrorException('JWT secret is not defined');
        }
        const options = { expiresIn: '24h' };
        return jwt.sign(payload, secret, options);
    }
    async storeRefreshToken(token, userId) {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 3);
        const refreshTokenEntity = new this.refreshTokenModel({
            token,
            userId,
            expiryDate,
        });
        await refreshTokenEntity.save();
    }
    async refreshTokens(refreshToken) {
        const tokenDoc = await this.refreshTokenModel.findOne({
            token: refreshToken,
            expiryDate: { $gt: new Date() },
        });
        if (!tokenDoc)
            throw new common_1.UnauthorizedException('Invalid or expired refresh token');
        const user = await this.userModel.findById(tokenDoc.userId);
        if (!user)
            throw new common_1.UnauthorizedException('User not found');
        await this.refreshTokenModel.deleteMany({ userId: tokenDoc.userId });
        const newAccessToken = this.generateJwtToken(user.email, user.firstName, user.lastName, user.role);
        const newRefreshToken = (0, uuid_1.v4)();
        await this.storeRefreshToken(newRefreshToken, user._id);
        return { token: newAccessToken, refreshToken: newRefreshToken };
    }
    async changePassword(email, oldPassword, newPassword) {
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new common_1.NotFoundException('User not found...');
        }
        const passwordMatch = await bcrypt.compare(oldPassword, user.password);
        if (!passwordMatch) {
            throw new common_1.UnauthorizedException('Wrong credentials');
        }
        const newHashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = newHashedPassword;
        await user.save();
    }
    async forgotPassword(email) {
        const user = await this.userModel.findOne({ email });
        if (user) {
            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours() + 1);
            const resetToken = (0, nanoid_1.nanoid)(64);
            const resetEntry = new this.resetTokenModel({
                token: resetToken,
                userId: user._id,
                expiryDate,
            });
            try {
                await resetEntry.save();
                await this.mailService.sendPasswordResetEmail(email, resetToken);
            }
            catch (error) {
                console.error('Error saving reset token:', error);
                throw new common_1.InternalServerErrorException('Failed to save reset token');
            }
        }
        return { message: 'If this user exists, they will receive an email' };
    }
    async resetPassword(newPassword, resetToken) {
        const tokenDoc = await this.resetTokenModel.findOne({
            token: resetToken,
            expiryDate: { $gt: new Date() },
        });
        if (!tokenDoc) {
            throw new common_1.UnauthorizedException('Invalid link');
        }
        const user = await this.userModel.findById(tokenDoc.userId);
        if (!user) {
            throw new common_1.InternalServerErrorException('User not found');
        }
        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();
        await this.resetTokenModel.deleteOne({ _id: tokenDoc._id });
        return { message: 'Password reset successfully' };
    }
    async logout(userId) {
        if (!userId) {
            throw new common_1.UnauthorizedException('User ID not found');
        }
        const result = await this.refreshTokenModel.deleteOne({ userId });
        if (result.deletedCount === 0) {
            console.log('⚠️ No refresh token found for this user.');
        }
        else {
            console.log('✅ Refresh token deleted successfully.');
        }
        return { message: 'Logout successful' };
    }
    async getUserDetails(userId) {
        if (!mongoose_1.Types.ObjectId.isValid(userId)) {
            throw new common_1.BadRequestException('Invalid user ID');
        }
        return this.userModel.findById(userId)
            .select('-password -refreshTokens -resetTokens')
            .orFail(() => new common_1.NotFoundException('User not found'));
    }
    async updateUserRole(userId, newRole) {
        if (!mongoose_1.Types.ObjectId.isValid(userId)) {
            throw new common_1.BadRequestException('Invalid user ID');
        }
        if (newRole === Role_enum_1.Role.Admin) {
            throw new common_1.BadRequestException('Cannot assign admin role through this endpoint');
        }
        const user = await this.userModel.findById(userId);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (user.role === Role_enum_1.Role.Admin) {
            throw new common_1.BadRequestException('Cannot modify admin roles');
        }
        user.role = newRole;
        await user.save();
        return {
            message: 'User role updated successfully',
            user: {
                id: user._id,
                email: user.email,
                role: user.role
            }
        };
    }
    updateUser(userId, updateData) {
        if (!mongoose_1.Types.ObjectId.isValid(userId)) {
            throw new common_1.BadRequestException('Invalid user ID');
        }
        return this.userModel.findByIdAndUpdate(userId, updateData, { new: true })
            .select('-password -refreshTokens -resetTokens')
            .orFail(() => new common_1.NotFoundException('User not found'));
    }
    async searchUsers(searchTerm) {
        if (!searchTerm.trim()) {
            return [];
        }
        const escapedSearchTerm = searchTerm.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const query = {
            $or: [
                { email: { $regex: escapedSearchTerm, $options: 'i' } },
                { firstName: { $regex: escapedSearchTerm, $options: 'i' } },
                { lastName: { $regex: escapedSearchTerm, $options: 'i' } }
            ]
        };
        return this.userModel.find(query)
            .select('-password -refreshTokens -resetTokens')
            .exec();
    }
    async deleteUser(userId) {
        if (!mongoose_1.Types.ObjectId.isValid(userId)) {
            throw new common_1.BadRequestException('Invalid user ID');
        }
        const user = await this.userModel.findById(userId);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (user.role === Role_enum_1.Role.Admin) {
            throw new common_1.BadRequestException('Cannot delete admin account');
        }
        await this.userModel.deleteOne({ _id: userId });
        return { message: 'User deleted successfully' };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)('Users')),
    __param(1, (0, mongoose_2.InjectModel)('RefreshToken')),
    __param(2, (0, mongoose_2.InjectModel)('ResetToken')),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_1.Model !== "undefined" && mongoose_1.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_1.Model !== "undefined" && mongoose_1.Model) === "function" ? _b : Object, typeof (_c = typeof mongoose_1.Model !== "undefined" && mongoose_1.Model) === "function" ? _c : Object, typeof (_d = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _d : Object, typeof (_e = typeof mail_service_1.MailService !== "undefined" && mail_service_1.MailService) === "function" ? _e : Object])
], UsersService);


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

/***/ "bcrypt":
/*!*************************!*\
  !*** external "bcrypt" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("bcrypt");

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

/***/ "jsonwebtoken":
/*!*******************************!*\
  !*** external "jsonwebtoken" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("jsonwebtoken");

/***/ }),

/***/ "mongoose":
/*!***************************!*\
  !*** external "mongoose" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("mongoose");

/***/ }),

/***/ "nanoid":
/*!*************************!*\
  !*** external "nanoid" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("nanoid");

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
/*!*******************************!*\
  !*** ./apps/auth/src/main.ts ***!
  \*******************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
const auth_module_1 = __webpack_require__(/*! ./auth.module */ "./apps/auth/src/auth.module.ts");
dotenv.config();
async function bootstrap() {
    const app = await core_1.NestFactory.create(auth_module_1.AuthModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
            queue: 'auth_queue',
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
    await app.startAllMicroservices();
    const port = process.env.AUTH_PORT || 3002;
    await app.listen(port);
    const logger = new common_1.Logger('Bootstrap');
    logger.log(`🚀 Auth microservice is running on port ${port}`);
    logger.log('Auth microservice is also listening on RabbitMQ');
}
bootstrap();

})();

/******/ })()
;