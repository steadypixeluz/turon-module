"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelServicesCompanySchema = exports.ModelServicesCompany = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = __importDefault(require("mongoose"));
const customer_status_enums_1 = require("../../../enums/customer-status.enums");
const country_schema_1 = require("../../../data/country/schemas/country.schema");
let ModelServicesCompany = class ModelServicesCompany {
};
exports.ModelServicesCompany = ModelServicesCompany;
__decorate([
    (0, mongoose_1.Prop)({ unique: true }),
    __metadata("design:type", Number)
], ModelServicesCompany.prototype, "uid", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "company_name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ unique: true }),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "company_inn", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "company_address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.default.Types.ObjectId, ref: "Country" }),
    __metadata("design:type", country_schema_1.ModelCountry)
], ModelServicesCompany.prototype, "company_country", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "company_email", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "company_phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], ModelServicesCompany.prototype, "about", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: "string",
        enum: customer_status_enums_1.CustomerCompanyStatus,
        default: customer_status_enums_1.CustomerCompanyStatus.new,
    }),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [{ type: Number, enum: [1, 2, 3] }],
        default: [1],
    }),
    __metadata("design:type", Array)
], ModelServicesCompany.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "reason", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [mongoose_2.default.Schema.Types.ObjectId], ref: "Customer" }),
    __metadata("design:type", Array)
], ModelServicesCompany.prototype, "customers", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [mongoose_2.default.Schema.Types.ObjectId], ref: "services" }),
    __metadata("design:type", Array)
], ModelServicesCompany.prototype, "services", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "web_site", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "logo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], ModelServicesCompany.prototype, "is_deleted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", String)
], ModelServicesCompany.prototype, "deleted_at", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Date)
], ModelServicesCompany.prototype, "update_date", void 0);
exports.ModelServicesCompany = ModelServicesCompany = __decorate([
    (0, mongoose_1.Schema)({ collection: "services-company", timestamps: true })
], ModelServicesCompany);
exports.ModelServicesCompanySchema = mongoose_1.SchemaFactory.createForClass(ModelServicesCompany);
