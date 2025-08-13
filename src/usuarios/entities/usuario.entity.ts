import { ApiProperty } from '@nestjs/swagger';

export class Usuario {
  @ApiProperty()
  public id: number;

  @ApiProperty()
  public nombre: string;

  @ApiProperty()
  public correoElectronico: string;

  @ApiProperty()
  public contrasena: string;

  @ApiProperty()
  public direccion: string;

  constructor(
    id: number,
    nombre: string,
    correoElectronico: string,
    contrasena: string,
    direccion: string,
  ) {
    this.id = id;
    this.nombre = nombre;
    this.correoElectronico = correoElectronico;
    this.contrasena = contrasena;
    this.direccion = direccion;
  }
}
