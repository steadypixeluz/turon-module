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
exports.ModelMenuProductFeatureSchema = exports.ModelMenuProductFeature = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = __importDefault(require("mongoose"));
const menu_schema_1 = require("../../menu/schemas/menu.schema");
const product_feature_1 = require("../../product-feature");
let ModelMenuProductFeature = class ModelMenuProductFeature {
};
exports.ModelMenuProductFeature = ModelMenuProductFeature;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.ObjectId, ref: 'ProductFeature' }),
    __metadata("design:type", product_feature_1.ModelProductFeature)
], ModelMenuProductFeature.prototype, "feature", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.ObjectId, ref: 'Menu' }),
    __metadata("design:type", menu_schema_1.ModelMenu)
], ModelMenuProductFeature.prototype, "menu", void 0);
exports.ModelMenuProductFeature = ModelMenuProductFeature = __decorate([
    (0, mongoose_1.Schema)({ collection: 'menu-product-feature', timestamps: true })
], ModelMenuProductFeature);
exports.ModelMenuProductFeatureSchema = mongoose_1.SchemaFactory.createForClass(ModelMenuProductFeature);
exports.ModelMenuProductFeatureSchema.index({ menu: 1 });
