import "./App.css";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";

import Login from "./pages/Login";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import Contactlayout from "./layout/Contactlayout";
import Info from "./components/Info";
import Form from "./components/Form";
import NotFound from "./pages/NotFound";
import UserLayout from "./layout/UserLayout";
import Users from "./pages/Users";
import { singleuserLoader, userLoader } from "./utils/userloader";
import User from "./components/User";
function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contactlayout />}>
          <Route path="info" element={<Info/>} />
          <Route path="form" element={<Form/>} />
        </Route>
        <Route path="login" element={<Login />} />
        <Route path="users" element={<UserLayout/>}>
          <Route index element={<Users/>} loader={userLoader}/>
          <Route path = ":id" element={<User/>} loader={singleuserLoader}/>
        </Route>
        <Route path="*" element={<NotFound/>}/>
      </Route>
    )
  );
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
