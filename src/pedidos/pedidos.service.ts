import { Injectable } from '@nestjs/common';
import { CreatePedidoDto } from './dtos/create.pedido.dto';
import { Pedido } from './entities/pedido.entity';
import { UsuariosService } from 'src/usuarios/usuarios.service';

@Injectable()
export class PedidosService {
  private pedidos: Pedido[] = [];

  constructor(private usuariosService: UsuariosService) {}

  createPedido(pedidoDto: CreatePedidoDto): Pedido {
    const usuario = this.usuariosService.findOne(pedidoDto.usuarioId);
    const pedido = new Pedido();
    pedido.id = this.pedidos.length + 1;
    pedido.usuario = usuario;
    pedido.fechaPedido = new Date();
    pedido.estado = pedidoDto.estado;
    pedido.total = pedidoDto.total;

    this.pedidos.push(pedido);
    return pedido;
  }
}
