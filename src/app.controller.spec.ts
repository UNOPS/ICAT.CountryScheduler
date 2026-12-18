import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;
  let appService: Record<string, jest.Mock>;

  beforeEach(async () => {
    appService = {
      getHello: jest.fn().mockReturnValue('Hello World!'),
      manualSynUserOne: jest.fn(),
      manualSynCountryOne: jest.fn(),
    };
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{ provide: AppService, useValue: appService }],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  it('answers the health check', () => {
    expect(appController.getHello()).toBe('Hello World!');
  });

  it('waits for a sync job to finish', async () => {
    appService.manualSynCountryOne.mockResolvedValue(undefined);
    await expect(appController.manualSyncCountryOne({ id: 1 })).resolves.toBeUndefined();
    expect(appService.manualSynCountryOne).toHaveBeenCalledWith({ id: 1 });
  });

  it('passes a failed sync job on to the exception filter', async () => {
    const failure = new TypeError("Cannot read properties of undefined (reading 'id')");
    appService.manualSynUserOne.mockRejectedValue(failure);
    await expect(appController.manualSyncUserOne({})).rejects.toBe(failure);
  });
});
