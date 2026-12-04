import { JWT, Session } from "@fullauth/core";

// decalre module to extend the library type
declare module "@fullauth/core" {
  // jwt containing the user session (when using token strategy)
  interface JWT {
    user: {
      id: string;
      email: string;
      username: string;
    };
  }
  // the session object returned by useSession hook
  interface Session {
    user: {
      id: string;
      email: string;
      username: string;
    };
  }
}
