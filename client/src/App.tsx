import { AuthProvider } from "./context/AuthContext";
import { SocketContext, socket } from "./context/SocketContext";
import { NotificationProvider } from "./context/NotificationContext";
import AppRouter from "./router/AppRouter";
import "./index.css";

function App() {
  return (
    <AuthProvider>
      <SocketContext.Provider value={socket}>
        <NotificationProvider>
          <AppRouter />
        </NotificationProvider>
      </SocketContext.Provider>
    </AuthProvider>
  );
}

export default App;
