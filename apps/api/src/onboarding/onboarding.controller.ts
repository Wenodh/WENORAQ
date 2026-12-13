import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { SupabaseAuthGuard, SupabaseAuthenticatedRequest } from "../auth/supabase-auth.guard";
import { CreateBusinessDto } from "./create-business.dto";
import { OnboardingService } from "./onboarding.service";

@Controller("onboarding")
@UseGuards(SupabaseAuthGuard)
export class OnboardingController {
  constructor(private readonly onboarding: OnboardingService) {}

  @Post("business")
  createBusiness(
    @Req() request: SupabaseAuthenticatedRequest,
    @Body() body: CreateBusinessDto,
  ) {
    return this.onboarding.createFirstBusiness(request.user ?? {}, body.name);
  }
}
