import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';




@Injectable()
export class NotifsService {
        constructor(@Inject('NOTIF_CLIENT') private readonly notifClient: ClientProxy) { } 


    // ---------------------------------------- NOTIFICATION --------------------------------//
    // ************************************************************************* //

    // get notifications by user id
    async getNotificationsByUserId(userId: string) {
        return await this.notifClient.send({ cmd: 'notification' }, { userId });
    }

}
