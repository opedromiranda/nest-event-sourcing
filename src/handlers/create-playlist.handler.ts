import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlaylistEvent } from '../entities/playlist-event.entity';
import { CreatePlaylistCommand } from '../commands/create-playlist.command';
import { nanoid } from 'nanoid';
import { PlaylistAggregate } from '../playlist.aggregate';

@CommandHandler(CreatePlaylistCommand)
export class CreatePlaylistHandler implements ICommandHandler<CreatePlaylistCommand> {
  constructor(
    @InjectRepository(PlaylistEvent)
    private playlistRepo: Repository<PlaylistEvent>,
  ) {}

  async execute(command: CreatePlaylistCommand): Promise<string> {
    const aggregate = PlaylistAggregate.create(nanoid(), command.name);
    const events = aggregate.getUncommittedEvents();
    await this.playlistRepo.save(events);
    return aggregate.getPlaylistId();
  }
}
