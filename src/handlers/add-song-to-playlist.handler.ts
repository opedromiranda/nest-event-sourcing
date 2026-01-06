import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlaylistEvent } from '../entities/playlist-event.entity';
import { AddSongToPlaylistCommand } from '../commands/add-song-to-playlist.command';
import { PlaylistAggregate } from '../playlist.aggregate';

@CommandHandler(AddSongToPlaylistCommand)
export class AddSongToPlaylistHandler implements ICommandHandler<AddSongToPlaylistCommand> {
  constructor(
    @InjectRepository(PlaylistEvent)
    private playlistRepo: Repository<PlaylistEvent>,
  ) {}

  async execute(command: AddSongToPlaylistCommand): Promise<boolean> {
    const existingEvents = await this.playlistRepo.find({
      where: { playlistId: command.playlistId },
    });
    const aggregate = new PlaylistAggregate(existingEvents);

    aggregate.addSong(command.songId);

    const events = aggregate.getUncommittedEvents();
    await this.playlistRepo.save(events);

    return true;
  }
}
