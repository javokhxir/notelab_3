import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Notebook } from './models/notebook.model';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { UpdateNotebookDto } from './dto/update-notebook.dto';

@Injectable()
export class NotebooksService {
  constructor(
    @InjectModel(Notebook)
    private notebookModel: typeof Notebook,
  ) { }

  async create(dto: CreateNotebookDto) {
    return this.notebookModel.create(dto);
  }

  findAll() {
    return this.notebookModel.findAll();
  }

  async findOne(id: number) {
    const notebook = await this.notebookModel.findByPk(id);
    if (!notebook) throw new NotFoundException('notebook not found');
    return notebook;
  }

  async update(id: number, dto: UpdateNotebookDto) {
    const notebook = await this.findOne(id);
    await notebook.update(dto);
    return notebook;
  }

  async remove(id: number) {
    const notebook = await this.findOne(id);
    await notebook.destroy();
    return { message: 'notebook deleted successfully' };
  }
}
