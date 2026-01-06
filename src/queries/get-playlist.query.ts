import { Query } from '@nestjs/cqrs';
import { PlaylistAggregate } from '../playlist.aggregate';

export class GetPlaylistQuery extends Query<PlaylistAggregate | null> {
  constructor(public readonly playlistId: string) {
    super();
  }
}
