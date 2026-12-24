import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { CustomerCompanyStatus } from "../../../enums/customer-status.enums";
import { ModelCountry } from "../../../data/country/schemas/country.schema";
import { ModelCustomers } from "../../../data/customer";
import { Lang } from "../../../data/interfaces";
import { ModelServices } from "../../../data/services/schemas/services.schema";

@Schema({ collection: "services-company", timestamps: true })
export class ModelServicesCompany {
  @Prop({ unique: true })
  uid: number;
  @Prop()
  company_name: string;
  @Prop({ unique: true })
  company_inn: string;
  @Prop()
  company_address: string;
  @Prop({ type: mongoose.Types.ObjectId, ref: "Country" })
  company_country: ModelCountry;
  @Prop()
  company_email: string;
  @Prop()
  company_phone: string;

  @Prop({ type: Object })
  about: Lang;
  @Prop({
    type: "string",
    enum: CustomerCompanyStatus,
    default: CustomerCompanyStatus.new,
  })
  status: string;
  @Prop({
    type: [{ type: Number, enum: [1, 2, 3] }],
    default: [1],
  })
  type: number[];
  @Prop()
  reason:string
  @Prop({ type: [mongoose.Schema.Types.ObjectId], ref: "Customer" })
  customers: [ModelCustomers];
  @Prop({ type: [mongoose.Schema.Types.ObjectId], ref: "services" })
  services: [ModelServices];
  @Prop()
  web_site: string;
  @Prop()
  logo: string;
  @Prop({ default: false })
  is_deleted: boolean;
  @Prop({ default: null })
  deleted_at: string;
  @Prop({ type: Date, default: null })
  update_date: Date;
}

export const ModelServicesCompanySchema =
  SchemaFactory.createForClass(ModelServicesCompany);
