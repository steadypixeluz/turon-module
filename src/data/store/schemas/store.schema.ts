import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { ModelCustomerCompany } from "../../customer-company/schemas/customer-company.schema";
import { ModelCustomers } from "../../customer/schemas/customer.schema";
import { Lang } from "../../../data/interfaces";

@Schema({ collection: "stores", timestamps: true })
export class ModelStore {
  @Prop({ required: true })
  name: string;
  @Prop({ required: true, unique: true })
  slug: string;
  @Prop({ type: Object })
  description: Lang;
  @Prop()
  logo: string;
  @Prop()
  banner: string;
  @Prop()
  manufacturer: boolean;
  @Prop({ type: Object })
  about: Lang;
  @Prop()
  email: string;
  @Prop()
  phone: string;
  @Prop({ type: Object })
  address: Lang;
  @Prop()
  floor_space: number;
  @Prop()
  self_owned: number;
  @Prop()
  production_machinery: number;
  @Prop()
  max_capacity: number;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: "CustomerCompany",
    required: true,
  })
  customer_company: ModelCustomerCompany;
  @Prop({
    type: [mongoose.Schema.Types.ObjectId],
    ref: "Customer",
    default: [],
  })
  customers: ModelCustomers[];
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
  })
  main_employee: ModelCustomers;
  @Prop({ default: false })
  is_deleted: boolean;
    @Prop({ default: false })
  view_country: boolean;
  @Prop({ default: null })
  deleted_at: string;
}

export const ModelStoreSchema = SchemaFactory.createForClass(ModelStore);
