import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Song } from './entities/song.entity';
import {
  PlaylistCreatedEvent,
  PlaylistEvent,
  PlaylistSongAddedEvent,
  PlaylistSongRemovedEvent,
} from './entities/playlist-event.entity';
import { CreatePlaylistHandler } from './handlers/create-playlist.handler';
import { CqrsModule } from '@nestjs/cqrs';
import { AddSongToPlaylistHandler } from './handlers/add-song-to-playlist.handler';
import { RemoveSongFromPlaylistHandler } from './handlers/remove-song-to-playlist.handler';
import { GetPlaylistHandler } from './handlers/get-playlist.handler';

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'test.db',
      entities: [
        Song,
        PlaylistEvent,
        PlaylistCreatedEvent,
        PlaylistSongAddedEvent,
        PlaylistSongRemovedEvent,
      ],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([
      Song,
      PlaylistEvent,
      PlaylistCreatedEvent,
      PlaylistSongAddedEvent,
      PlaylistSongRemovedEvent,
    ]),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    CreatePlaylistHandler,
    AddSongToPlaylistHandler,
    RemoveSongFromPlaylistHandler,
    GetPlaylistHandler,
  ],
})
export class AppModule {
  constructor(appService: AppService) {
    void appService.seedData();
  }
}
