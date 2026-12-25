import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { ModelMenu } from '../../menu/schemas/menu.schema';
import { ModelProductFeature } from '../../product-feature';

@Schema({ collection: 'menu-product-feature', timestamps: true })
export class ModelMenuProductFeature {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'ProductFeature' })
  feature: ModelProductFeature;
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Menu' })
  menu: ModelMenu;
}

export const ModelMenuProductFeatureSchema = SchemaFactory.createForClass(
  ModelMenuProductFeature,
);

ModelMenuProductFeatureSchema.index({ menu: 1 });
