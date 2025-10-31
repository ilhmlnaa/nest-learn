import { IsString, IsNotEmpty } from 'class-validator';

export class CreateHelloDto {
  @IsString({ message: 'Pesan harus berupa string' })
  @IsNotEmpty({ message: 'Pesan tidak boleh kosong' })
  pesan: string;
}
