interface PostLoginUserData {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
}

export interface LoginResponse {
  user: PostLoginUserData;
  token: string;
}

export type TokenVerificationResponse = PostLoginUserData;
