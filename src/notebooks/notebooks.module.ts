import { Module } from '@nestjs/common';
import { NotebooksService } from './notebooks.service';
import { NotebooksController } from './notebooks.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Notebook } from './models/notebook.model';

@Module({
  imports: [SequelizeModule.forFeature([Notebook])],
  controllers: [NotebooksController],
  providers: [NotebooksService],
})
export class NotebooksModule {}
