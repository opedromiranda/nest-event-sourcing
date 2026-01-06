import { Command } from '@nestjs/cqrs';

export class CreatePlaylistCommand extends Command<string> {
  constructor(public readonly name: string) {
    super();
  }
}
