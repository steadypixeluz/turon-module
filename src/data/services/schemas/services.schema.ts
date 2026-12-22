import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Lang } from "../../../data/interfaces/lang";
@Schema({ collection: "services", timestamps: true })
export class ModelServices {
  @Prop({ required: true, type: Object })
  title: Lang;
  @Prop({ type: Object })
  subtitle: Lang;
  @Prop({ type: Object })
  about: Lang;
  @Prop()
  banner_image: string;
  @Prop()
  icon: string;
  @Prop()
  icon_image: string;
  @Prop({ unique: true })
  group: string;
  @Prop({
    type: Number,
    enum: [1, 2, 3, 4],
    //1 LOGISTIKA 2 OLAMAN 3 SOTAMAN 4 boshqa
    default: 4,
  })
  type: number;
  @Prop()
  position: number;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: "service",
  })
  parent_service: ModelServices;
  @Prop({ default: false })
  is_main: boolean;
  @Prop({ default: false })
  product_view: boolean;
  @Prop({ default: false })
  is_deleted: boolean;
}

export const ModelServicesSchema = SchemaFactory.createForClass(ModelServices);
