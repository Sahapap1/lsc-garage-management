import { createContext, useContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";
import type { PublicUser } from "../types";

export type AppState = {
  user: PublicUser;
  menuOpen: boolean;
};

export type AppAction =
  | { type: "userLoaded"; user: PublicUser }
  | { type: "menuOpened" }
  | { type: "menuClosed" };

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "userLoaded": {
      return { ...state, user: action.user };
    }
    case "menuOpened": {
      return { ...state, menuOpen: true };
    }
    case "menuClosed": {
      return { ...state, menuOpen: false };
    }
    default: {
      throw Error("Unknown action: " + (action as { type: string }).type);
    }
  }
}

const AppContext = createContext<AppState | null>(null);
const AppDispatchContext = createContext<Dispatch<AppAction> | null>(null);

type AppProviderProps = {
  user: PublicUser;
  children: ReactNode;
};

export function AppProvider({ user, children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, { user, menuOpen: false });

  useEffect(() => {
    dispatch({ type: "userLoaded", user });
  }, [user]);

  return (
    <AppContext value={state}>
      <AppDispatchContext value={dispatch}>{children}</AppDispatchContext>
    </AppContext>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}

export function useAppDispatch() {
  const context = useContext(AppDispatchContext);
  if (!context) throw new Error("useAppDispatch must be used inside AppProvider");
  return context;
}

export function useCurrentUser() {
  return useApp().user;
}
