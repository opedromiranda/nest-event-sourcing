import { Command } from '@nestjs/cqrs';

export class RemoveSongFromPlaylistCommand extends Command<boolean> {
  constructor(
    public readonly playlistId: string,
    public readonly songId: number,
  ) {
    super();
  }
}
