import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlaylistEvent } from '../entities/playlist-event.entity';
import { PlaylistAggregate } from '../playlist.aggregate';
import { GetPlaylistQuery } from '../queries/get-playlist.query';

@QueryHandler(GetPlaylistQuery)
export class GetPlaylistHandler implements IQueryHandler<GetPlaylistQuery> {
  constructor(
    @InjectRepository(PlaylistEvent)
    private playlistRepo: Repository<PlaylistEvent>,
  ) {}

  async execute(query: GetPlaylistQuery): Promise<PlaylistAggregate | null> {
    const existingEvents = await this.playlistRepo.find({
      where: { playlistId: query.playlistId },
    });
    if (!existingEvents?.length) {
      return null;
    }

    return new PlaylistAggregate(existingEvents);
  }
}
