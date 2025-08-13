import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { PedidosModule } from './pedidos/pedidos.module';

@Module({
  imports: [UsuariosModule, PedidosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
