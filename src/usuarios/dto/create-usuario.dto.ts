import { ApiProperty } from '@nestjs/swagger';

export class CreateUsuarioDto {
  @ApiProperty({ default: 'juan' })
  public nombre: string;

  @ApiProperty({ default: 'juan@mail.com' })
  public correoElectronico: string;

  @ApiProperty({ default: '123' })
  public contrasena: string;

  @ApiProperty({ default: 'calle 123' })
  public direccion: string;

  constructor(
    nombre: string,
    correoElectronico: string,
    contrasena: string,
    direccion: string,
  ) {
    this.nombre = nombre;
    this.correoElectronico = correoElectronico;
    this.contrasena = contrasena;
    this.direccion = direccion;
  }
}
