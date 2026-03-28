import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('App')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Get hello message', description: 'Returns a greeting message.' })
  @ApiResponse({ status: 200, description: 'Successful response', type: String })
  getHello(): string {
    return this.appService.getHello();
  }
}
