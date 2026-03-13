import { createContext, useContext, useReducer } from "react";
import { authReducer, initialAuthState } from "../reducers/authReducer";
import { taskReducer, initialTaskState } from "../reducers/taskReducer";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authState, authDispatch] = useReducer(authReducer, initialAuthState);
  const [taskState, taskDispatch] = useReducer(taskReducer, initialTaskState);

  return (
    <AuthContext.Provider value={{ authState, authDispatch, taskState, taskDispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const { authState, authDispatch } = useContext(AuthContext);
  return { state: authState, dispatch: authDispatch };
}

export function useTasks() {
  const { taskState, taskDispatch } = useContext(AuthContext);
  return { state: taskState, dispatch: taskDispatch };
}