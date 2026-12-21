import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Lang } from '../../../data/interfaces';
import { ModelProductInfo } from '../../../data/product';

@Schema({ collection: 'product-document', timestamps: true })
export class ModelProductDocument {
  @Prop()
  file?: string;
  @Prop()
  poster?: string;
  @Prop({ type: Object })
  name?: Lang;
  @Prop({ type: Object })
  file_data?: Object;
  @Prop()
  link?: string;
  @Prop()
  position: number;
  @Prop({ type: mongoose.Types.ObjectId, ref: 'product' })
  product: ModelProductInfo;
  @Prop({ default: false })
  is_main?: boolean;
  @Prop({ default: false })
  is_deleted: boolean;

}

export const ModelProductDocumentSchema =
  SchemaFactory.createForClass(ModelProductDocument);
