import { Module } from '@nestjs/common';
import { PedidosController } from './pedidos.controller';
import { PedidosService } from './pedidos.service';
import { UsuariosModule } from 'src/usuarios/usuarios.module';

@Module({
  controllers: [PedidosController],
  providers: [PedidosService],
  imports: [UsuariosModule],
})
export class PedidosModule {}
