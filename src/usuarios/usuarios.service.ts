import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuariosService {
  private usuarios: Usuario[] = [];

  constructor() {
    this.usuarios.push(
      new Usuario(1, 'juan', 'juan@mail.com', '123', 'calle 123'),
    );
  }

  create(createUsuarioDto: CreateUsuarioDto): Usuario {
    const usuarioEncontrado = this.usuarios.find(
      (usuario: Usuario) =>
        usuario.correoElectronico === createUsuarioDto.correoElectronico,
    );
    if (usuarioEncontrado) {
      throw new BadRequestException('Usuario ya existe');
    }
    const nuevoUsuario = new Usuario(
      this.usuarios.length + 1,
      createUsuarioDto.nombre,
      createUsuarioDto.correoElectronico,
      createUsuarioDto.contrasena,
      createUsuarioDto.direccion,
    );
    this.usuarios.push(nuevoUsuario);
    return nuevoUsuario;
  }

  findAll(): Usuario[] {
    return this.usuarios;
  }

  findOne(id: number) {
    const usuarioEncontrado = this.usuarios.find(
      (usuario: Usuario) => usuario.id === id,
    );
    //if (usuarioEncontrado == undefined)
    if (!usuarioEncontrado)
      throw new NotFoundException('Usuario no encontrado');

    return usuarioEncontrado;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
