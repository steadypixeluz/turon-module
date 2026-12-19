import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Lang } from '../../../data/interfaces';
import { ModelServices } from '../../../data/services';
@Schema({ collection: 'services-feature', timestamps: true })
export class ModelServicesFeature {
  @Prop({ required: true, type: Object })
  title: Lang;
  @Prop({ type: Object })
  subtitle: Lang;
  @Prop()
  icon: string;
  @Prop()
  position: number;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'service',
    required: true,
  })
  parent_service: ModelServices;
  @Prop({ default: false })
  is_deleted: boolean;
}

export const ModelServicesFeatureSchema = SchemaFactory.createForClass(ModelServicesFeature);
