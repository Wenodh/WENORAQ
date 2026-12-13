import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { WenoraqIdentityGuard } from "./wenoraq-identity.guard";
import { SupabaseAuthGuard } from "./supabase-auth.guard";
import { SupabaseAuthService } from "./supabase-auth.service";

@Module({
  imports: [PrismaModule],
  providers: [SupabaseAuthService, SupabaseAuthGuard, WenoraqIdentityGuard],
  exports: [SupabaseAuthGuard, SupabaseAuthService, WenoraqIdentityGuard],
})
export class AuthModule {}
