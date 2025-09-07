import { Controller, Get, Req } from '@nestjs/common';
import { NotifsService } from './notifs.service';

@Controller('notifs')
export class NotifsController {

    constructor(private readonly notificationService: NotifsService) { }

    // ---------------------------------------- NOTIFICATION --------------------------------//
    // ************************************************************************* //

    // get notifications by user id
    @Get('all')
    async getNotificationsByUserId(
        @Req() req,
    ) {
        const userId = req.user.userId;
        return this.notificationService.getNotificationsByUserId(userId);
    }

}
