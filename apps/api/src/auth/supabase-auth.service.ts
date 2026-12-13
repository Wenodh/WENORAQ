import { Injectable } from "@nestjs/common";
import { createClient, type User } from "@supabase/supabase-js";

export interface AuthenticatedSupabaseUser {
  id: string;
  email?: string;
}

@Injectable()
export class SupabaseAuthService {
  private client: ReturnType<typeof createClient> | undefined;

  async verifyAccessToken(accessToken: string): Promise<AuthenticatedSupabaseUser | null> {
    const { data, error } = await this.getClient().auth.getUser(accessToken);

    if (error || !data.user) {
      return null;
    }

    return this.toAuthenticatedUser(data.user);
  }

  private getClient() {
    if (this.client) return this.client;

    const url = process.env.SUPABASE_URL;
    const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

    if (!url || !publishableKey) {
      throw new Error("SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must be configured for API authentication.");
    }

    this.client = createClient(url, publishableKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    });

    return this.client;
  }

  private toAuthenticatedUser(user: User): AuthenticatedSupabaseUser {
    return {
      id: user.id,
      ...(user.email ? { email: user.email } : {}),
    };
  }
}
