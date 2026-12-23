import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { ModelServicesCompany } from "../../services_company";
@Schema({ collection: "service-company-image", timestamps: true })
export class ModelServiceCompanyImage {
  @Prop()
  photo?: string;
  @Prop({ type: Object })
  image_data?: Object;
  @Prop()
  position: number;
  @Prop({ type: mongoose.Types.ObjectId, ref: "ServicesCompany" })
  service_company: ModelServicesCompany;
  @Prop({ default: false })
  is_main?: boolean;
}

export const ModelServiceCompanyImageSchema =
  SchemaFactory.createForClass(ModelServiceCompanyImage);
