import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Lang } from "../../interfaces";
import { ModelServicesCompany } from "../../services_company";

@Schema({ collection: "service-company-certificate", timestamps: true })
export class ModelServiceCompanyCertificate {
  @Prop()
  file?: string;
  @Prop()
  photo?: string;
  @Prop({ type: Object })
  name?: Lang;
  @Prop({ type: Object })
  description?: Lang;
  @Prop()
  position: number;
  @Prop({ type: mongoose.Types.ObjectId, ref: "ServicesCompany" })
  service_company: ModelServicesCompany;
}

export const ModelServiceCompanyCertificateSchema = SchemaFactory.createForClass(
  ModelServiceCompanyCertificate,
);
