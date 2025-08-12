import { Test, TestingModule } from '@nestjs/testing';
import { NotifsController } from './notifs.controller';
import { NotifsService } from './notifs.service';

describe('NotifsController', () => {
  let notifsController: NotifsController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [NotifsController],
      providers: [NotifsService],
    }).compile();

    notifsController = app.get<NotifsController>(NotifsController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(notifsController.getHello()).toBe('Hello World!');
    });
  });
});
