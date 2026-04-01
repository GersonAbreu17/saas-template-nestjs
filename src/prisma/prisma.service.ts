import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    // Conecta ao banco assim que o NestJS sobe
    await this.$connect();
  }

  async onModuleDestroy() {
    // Fecha a conexão ao desligar o servidor (evita conexões zumbis)
    await this.$disconnect();
  }
}