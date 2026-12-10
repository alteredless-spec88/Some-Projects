export interface AuthUser {
  email: string;
  image: string;
  name: string;
  id: string
}

export interface LoginPayload {
  email : string;
  password : string
}

// LoginPayload kısımlarında ufak bir hata olabilir, name ve password kısımlarını birazcık kurcalamak gerekebilir.

 export interface Register extends LoginPayload {
  name : string;
  password: string
} 

export interface RegisterPayload extends LoginPayload {
  name: string;
  password: string
}