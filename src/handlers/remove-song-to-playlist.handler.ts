import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlaylistEvent } from '../entities/playlist-event.entity';
import { PlaylistAggregate } from '../playlist.aggregate';
import { RemoveSongFromPlaylistCommand } from '../commands/remove-song-from-playlist.command';

@CommandHandler(RemoveSongFromPlaylistCommand)
export class RemoveSongFromPlaylistHandler implements ICommandHandler<RemoveSongFromPlaylistCommand> {
  constructor(
    @InjectRepository(PlaylistEvent)
    private playlistRepo: Repository<PlaylistEvent>,
  ) {}

  async execute(command: RemoveSongFromPlaylistCommand): Promise<boolean> {
    const existingEvents = await this.playlistRepo.find({
      where: { playlistId: command.playlistId },
    });
    const aggregate = new PlaylistAggregate(existingEvents);

    aggregate.removeSong(command.songId);

    const events = aggregate.getUncommittedEvents();
    await this.playlistRepo.save(events);

    return true;
  }
}
