import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { ModelProductInfo } from '../../product';
import { ModelProductFeature } from '../../product-feature';

@Schema({ collection: 'product-feature-select', timestamps: true })
export class ModelProductFeatureSelect {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'product' })
  product_info: ModelProductInfo;
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'product-feature' })
  feature: ModelProductFeature;
}

export const ModelProductFeatureSelectSchema = SchemaFactory.createForClass(
  ModelProductFeatureSelect,
);

ModelProductFeatureSelectSchema.index({ product_info: 1 });
