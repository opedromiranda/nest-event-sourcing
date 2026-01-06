import { Command } from '@nestjs/cqrs';

export class AddSongToPlaylistCommand extends Command<boolean> {
  constructor(
    public readonly playlistId: string,
    public readonly songId: number,
  ) {
    super();
  }
}
