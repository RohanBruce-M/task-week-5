import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

export default function useAuthContext() {
  return useContext(UserContext);
}
