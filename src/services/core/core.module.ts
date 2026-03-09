import { Module } from '@nestjs/common';
import { ClientModule } from './client/client.module';
import { ClientDatabaseConnectionModule } from './client_database_connection/client_database_connection.module';
import { ClientSubscription } from './client_subscription/domain/client_subscription.entity';
import { TypeIdentificationModule } from './type_identification/type_identification.module';
import { UserModule } from './user/user.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    ClientModule,
    ClientDatabaseConnectionModule,
    ClientSubscription,
    TypeIdentificationModule,
    UserModule,
    UploadModule,
  ],
  exports: [
    ClientModule,
    ClientDatabaseConnectionModule,
    ClientSubscription,
    TypeIdentificationModule,
    UserModule,
    UploadModule,
  ],
})
export class CoreModule {}
