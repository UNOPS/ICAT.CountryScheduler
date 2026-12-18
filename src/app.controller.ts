import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './auth/public.decorator';

@Controller('')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('methodology')
  manualSyncMethodology(): Promise<void> {
    return this.appService.manualSynMethod();
  }

  @Post('methodologyone')
  manualSyncMethodologyOne(@Body() dto: any): Promise<void> {
    return this.appService.manualSynMethodOne(dto);
  }

  @Post('methodologies')
  manualSyncMethodologies(@Body() dto: any): Promise<void> {
    return this.appService.manualSynMethodoloies(dto);
  }

  @Get('lerninigMeterial')
  manualSynclerninigMeterial(): Promise<void> {
    return this.appService.manualSynLerningMeterial();
  }

  @Post('lerninigMeterialOne')
  manualSynclerninigMeterialOne(@Body() dto: any): Promise<void> {
    return this.appService.synclearningMeterialOne(dto);
  }

  @Get('country')
  manualSyncCountry(): Promise<void> {
    return this.appService.manualSynCountry();
  }

  @Post('countryone')
  manualSyncCountryOne(@Body() dto: any): Promise<void> {
    return this.appService.manualSynCountryOne(dto);
  }

  @Get('country1')
  syncSectorCountry(): Promise<void> {
    return this.appService.syncSectorCountry();
  }

  @Get('user')
  manualSyncUser(): Promise<void> {
    return this.appService.manualSynUser();
  }

  @Post('userone')
  manualSyncUserOne(@Body() dto: any): Promise<void> {
    return this.appService.manualSynUserOne(dto);
  }
}
