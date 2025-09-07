import { Inject, Injectable, Logger } from '@nestjs/common';
import { NotifsGateway } from './notifs.gateway';
import { Notification, NotificationDocument } from 'libs/Schemas/notification.schema';
import { ClientProxy } from '@nestjs/microservices';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class NotifsService {
  private readonly logger = new Logger(NotifsService.name);

  constructor(
    @InjectModel(Notification.name) private notifModel: Model<NotificationDocument>,
    private readonly notifsGateway: NotifsGateway,
    @Inject('AUTH_CLIENT') private readonly authClient: ClientProxy,
  ) {}

  // ---------------------------------------- NOTIFICATION --------------------------------//
  // ************************************************************************* //

  async getNotificationsByUserId(userId: string) {
    try {
      this.logger.log(`Fetching notifications for userId=${userId}`);
      const notifications = await this.notifModel
        .find({ userId })
        .sort({ createdAt: -1 }) 
        .lean(); 
      return notifications;

    } catch (err) {
      this.logger.error(`Error fetching notifications: ${err.message}`, err.stack);
      throw err;
    }
  }

    // ************************************************************************* //
  // Notification to Admin when a new user registers

   async createAdminNotification(data: { userId: string; email: string }) {
    try {
      this.logger.log(`Creating notification for admin (user ${data.email})`);

      // trouver l’admin
      const admin = await this.notifModel.db
        .collection('users')
        .findOne({ role: 'Admin' });

      if (!admin) {
        this.logger.warn('No admin found to notify');
        return;
      }

      const notif = new this.notifModel({
        content: `Un nouvel utilisateur s'est enregistré : ${data.email}`,
        type: 'USER_REGISTERED',
        userId: admin._id.toString(),
      });

      await notif.save();
      this.notifsGateway.sendRealTimeNotification(admin._id.toString(), notif); 

      return { success: true };
    } catch (err) {
      this.logger.error(`Error creating admin notification: ${err.message}`, err.stack);
    }
  }
}
