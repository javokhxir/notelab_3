import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Note } from './models/notes.model';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NoteService {
  constructor(
    @InjectModel(Note)
    private noteModel: typeof Note,
  ) { }

  async create(dto: CreateNoteDto) {
    return this.noteModel.create(dto);
  }

  findAll() {
    return this.noteModel.findAll();
  }

  async findOne(id: number) {
    const note = await this.noteModel.findByPk(id);
    if (!note) throw new NotFoundException('note not found');
    return note;
  }

  async update(id: number, dto: UpdateNoteDto) {
    const notebook = await this.findOne(id);
    await notebook.update(dto);
    return notebook;
  }

  async remove(id: number) {
    const notebook = await this.findOne(id);
    await notebook.destroy();
    return { message: 'note deleted successfully' };
  }
}
