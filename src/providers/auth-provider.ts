export interface ForgotPasswordResponse {
  success: boolean;
  error?: { message: string };
}

export interface AuthProviderClient {
  forgotPassword: (email: string) => Promise<ForgotPasswordResponse>;
  logout: () => Promise<{ success: boolean }>;
}

export const authProvider: AuthProviderClient = {
  async forgotPassword(email: string): Promise<ForgotPasswordResponse> {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return (await res.json()) as ForgotPasswordResponse;
  },

  async logout(): Promise<{ success: boolean }> {
    return { success: true };
  },
};
