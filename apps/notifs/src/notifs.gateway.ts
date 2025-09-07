import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';


@WebSocketGateway({cors: true})
export class NotifsGateway {
  @WebSocketServer()
  server: Server;



  // ************************************************************************* //

  //  rejoindre une room 
  @SubscribeMessage('joinRoom')
  handleJoin(
    @MessageBody() userId: string,
    @ConnectedSocket() client: Socket,
  ) {
    client.join(userId);
    console.log(`✅ Client ${client.id} a rejoint la room: ${userId}`);
  }

  // ************************************************************************* //

  // Envoi de notification
  sendRealTimeNotification(event: string, payload: any, userId?: string) {
    if (userId) {
      this.server.to(userId).emit(event, payload);
    } else {
      this.server.emit(event, payload);
    }
  }
}
