import {
  ChildEntity,
  Column,
  Entity,
  PrimaryGeneratedColumn,
  TableInheritance,
} from 'typeorm';

export enum PlaylistEventsEnum {
  'created' = 'created',
  'songAdded' = 'songAdded',
  'songRemoved' = 'songRemoved',
}

@Entity()
@TableInheritance({ column: { type: 'varchar', name: 'type' } })
export class PlaylistEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  playlistId: string;
}

@ChildEntity(PlaylistEventsEnum.created)
export class PlaylistCreatedEvent extends PlaylistEvent {
  @Column()
  name: string;
}

@ChildEntity(PlaylistEventsEnum.songAdded)
export class PlaylistSongAddedEvent extends PlaylistEvent {
  @Column()
  songId: number;
}

@ChildEntity(PlaylistEventsEnum.songRemoved)
export class PlaylistSongRemovedEvent extends PlaylistEvent {
  @Column()
  songId: number;
}
