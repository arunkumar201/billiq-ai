import { Body, Controller, Delete, Get, Param, Patch, Post, Request } from '@nestjs/common';
import { ConnectorsService } from './connectors.service';
// import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; // Assuming auth guard exists

@Controller('connectors')
export class ConnectorsController {
  constructor(private readonly connectorsService: ConnectorsService) {}

  @Post()
  // @UseGuards(JwtAuthGuard)
  create(@Request() req, @Body() createConnectorDto: any) {
    // Mock user ID for now if auth not fully set up in this context
    const userId = req.user?.id || 'mock-user-id'; 
    return this.connectorsService.create(userId, createConnectorDto);
  }

  @Get()
  // @UseGuards(JwtAuthGuard)
  findAll(@Request() req) {
    const userId = req.user?.id || 'mock-user-id';
    return this.connectorsService.findAll(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.connectorsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConnectorDto: any) {
    return this.connectorsService.update(id, updateConnectorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.connectorsService.remove(id);
  }
}
