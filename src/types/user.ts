export interface DecodedUser {
    id: number;
    username: string;
    role: string;
  }
  
  export interface AuthState {
    user: DecodedUser | null;     
    token: string | null;        
    isAuthenticated: boolean;    
  }