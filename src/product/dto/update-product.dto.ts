import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType은 Nullable하게 만들어서 바꿀것만 바꾸게
export class UpdateProductDto extends PartialType(CreateProductDto) {}
