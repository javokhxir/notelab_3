import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Settings } from './models/setting.model';
import { CreateSettingsDto } from './dto/create-setting.dto';
import { UpdateSettingsDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
  constructor(
    @InjectModel(Settings)
    private settingsModel: typeof Settings,
  ) { }

  async create(dto: CreateSettingsDto) {
    return this.settingsModel.create(dto);
  }

  findAll() {
    return this.settingsModel.findAll();
  }

  async findOne(id: number) {
    const setting = await this.settingsModel.findByPk(id);
    if (!setting) throw new NotFoundException('Settings not found');
    return setting;
  }

  async update(id: number, dto: UpdateSettingsDto) {
    const setting = await this.findOne(id);
    await setting.update(dto);
    return setting;
  }

  async remove(id: number) {
    const setting = await this.findOne(id);
    await setting.destroy();
    return { message: 'Settings deleted successfully' };
  }
}
