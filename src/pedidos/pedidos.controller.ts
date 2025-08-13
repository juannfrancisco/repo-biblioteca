import { Body, Controller, Post } from '@nestjs/common';
import { CreatePedidoDto } from './dtos/create.pedido.dto';
import { Pedido } from './entities/pedido.entity';
import { PedidosService } from './pedidos.service';

@Controller('pedidos')
export class PedidosController {
  constructor(private service: PedidosService) {}

  @Post()
  createPedido(@Body() pedidoDto: CreatePedidoDto): Pedido {
    return this.service.createPedido(pedidoDto);
  }
}
