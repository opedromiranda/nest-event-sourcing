import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CreatePlaylistCommand } from './commands/create-playlist.command';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { AddSongToPlaylistCommand } from './commands/add-song-to-playlist.command';
import { RemoveSongFromPlaylistCommand } from './commands/remove-song-from-playlist.command';
import { GetPlaylistQuery } from './queries/get-playlist.query';

@Controller()
export class AppController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('playlist')
  createPlaylist(@Body('name') name: string) {
    const command = new CreatePlaylistCommand(name);
    return this.commandBus.execute(command);
  }

  @Post('playlist/:playlistId/song')
  addSongToPlaylist(
    @Param('playlistId') playlistId: string,
    @Body('songId') songId: number,
  ) {
    const command = new AddSongToPlaylistCommand(playlistId, songId);
    return this.commandBus.execute(command);
  }

  @Delete('playlist/:playlistId/song')
  removeSongFromPlaylist(
    @Param('playlistId') playlistId: string,
    @Body('songId') songId: number,
  ) {
    const command = new RemoveSongFromPlaylistCommand(playlistId, songId);
    return this.commandBus.execute(command);
  }

  @Get('playlist/:playlistId')
  getPlaylist(@Param('playlistId') playlistId: string) {
    const query = new GetPlaylistQuery(playlistId);
    return this.queryBus.execute(query);
  }
}
