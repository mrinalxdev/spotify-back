import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { SongsModule } from './songs/songs.module';
import { PlaylistsModule } from './playlists/playlists.module';
import { AuthModule } from './auth/auth.module';
import { HealthController } from './health.controller';

@Module({
  imports: [UsersModule, SongsModule, PlaylistsModule, AuthModule],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
