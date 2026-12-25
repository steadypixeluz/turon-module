import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Lang } from '../../../data/interfaces';

@Schema({ collection: 'product-feature', timestamps: true })
export class ModelProductFeature {
  @Prop({ type: Object })
  name: Lang;
  @Prop()
  icon?: string;
  @Prop({ default: true })
  is_active: boolean;
  @Prop({ default: false })
  is_deleted: boolean;
}

export const ModelProductFeatureSchema =
  SchemaFactory.createForClass(ModelProductFeature);
