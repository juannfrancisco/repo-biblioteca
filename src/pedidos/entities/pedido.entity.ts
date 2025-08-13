import { ApiProperty } from '@nestjs/swagger';
import { Usuario } from 'src/usuarios/entities/usuario.entity';

export class Pedido {
  @ApiProperty()
  public id: number;

  @ApiProperty()
  public usuario: Usuario;

  @ApiProperty()
  public fechaPedido: Date;

  @ApiProperty()
  public estado: string;

  @ApiProperty()
  public total: number;
}
