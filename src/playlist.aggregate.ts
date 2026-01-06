import { AggregateRoot } from '@nestjs/cqrs';
import {
  PlaylistCreatedEvent,
  PlaylistEvent,
  PlaylistSongAddedEvent,
  PlaylistSongRemovedEvent,
} from './entities/playlist-event.entity';

export class PlaylistAggregate extends AggregateRoot<PlaylistEvent> {
  private playlistId: string;
  private name: string;
  private songIds: number[] = [];

  constructor(events: PlaylistEvent[] = []) {
    super();
    events.forEach((event) => this.apply(event, true));
  }

  public static create(playlistId: string, name: string) {
    const playlist = new PlaylistAggregate();
    playlist.create(playlistId, name);
    return playlist;
  }

  private create(playlistId: string, name: string) {
    const event = new PlaylistCreatedEvent();
    event.playlistId = playlistId;
    event.name = name;
    this.apply(event);
  }
  private onPlaylistCreatedEvent(event: PlaylistCreatedEvent) {
    this.playlistId = event.playlistId;
    this.name = event.name;
  }

  public getPlaylistId() {
    return this.playlistId;
  }

  public addSong(songId: number) {
    const event = new PlaylistSongAddedEvent();
    event.playlistId = this.playlistId;
    event.songId = songId;

    this.apply(event);
  }
  private onPlaylistSongAddedEvent(event: PlaylistSongAddedEvent) {
    if (this.songIds.includes(event.songId)) {
      return;
    }
    this.songIds.push(event.songId);
  }

  public removeSong(songId: number) {
    const event = new PlaylistSongRemovedEvent();
    event.playlistId = this.playlistId;
    event.songId = songId;
    this.apply(event);
  }
  private onPlaylistSongRemovedEvent(event: PlaylistSongRemovedEvent) {
    const indexOfSong = this.songIds.indexOf(event.songId);
    if (indexOfSong !== -1) {
      this.songIds = [
        ...this.songIds.slice(0, indexOfSong),
        ...this.songIds.slice(indexOfSong + 1),
      ];
    }
  }
}
