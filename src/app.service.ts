import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from './entities/song.entity';
import songsData from './data/songs.json';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    @InjectRepository(Song)
    private songRepository: Repository<Song>,
  ) {}

  async seedData() {
    const songs = songsData.map((data) => this.songRepository.create(data));
    await this.songRepository.save(songs);
    this.logger.log(
      `Successfully added ${songsData.length} songs to the database!`,
    );
  }
}
