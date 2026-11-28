import { RouterProvider } from "react-router";
// import { router } from "./app.routes.jsx";
import "./style.scss";
import { router } from "./App.routes.jsx";
import { AuthProvider } from "./features/auth/auth.context.jsx";
import { InterviewProvider } from "./features/interview/interview.context.jsx";

function App() {
  return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
    // <AuthProvider>
    //   <RouterProvider router={router} />
    // </AuthProvider>
  );
}

export default App;
