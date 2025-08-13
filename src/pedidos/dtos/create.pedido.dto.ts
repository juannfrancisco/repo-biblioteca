import { ApiProperty } from '@nestjs/swagger';

export class CreatePedidoDto {
  @ApiProperty()
  public usuarioId: number;

  @ApiProperty()
  public estado: string;

  @ApiProperty()
  public total: number;
}
