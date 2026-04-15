import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Login from '../components/pages/Login/Login';
import Registration from '../components/pages/Registration/Registration';
import ProtectedRoute from '../components/common/ProtectedRoute/ProtectedRoute';
import App from "../src/App"
import Home from '../components/pages/Home/Home';
import Animals from '../components/pages/Animals/Animals';
import Prices from '../components/pages/Prices/Prices';
import AnimalPage from '../components/pages/AnimalPage/AnimalPage';
import CmsPages from '../components/pages/CmsPages/CmsPages';
import CmsPageEditor from '../components/pages/CmsPageEditor/CmsPageEditor';
import './index.css';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/registration",
    element: <Registration />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/animals",
    element:
      <Animals />
  },
  {
      path: "/animals/:id",
      element:
        <AnimalPage/>
    },
    {
      path: "/prices",
      element:
        <Prices />
    },
    {
      path: "/admin/cms",
      element:
      <ProtectedRoute>
        <CmsPages/>
      </ProtectedRoute>
    },
    {
      path: "/admin/cms/:id",
      element:
      <ProtectedRoute>
        <CmsPageEditor/>
      </ProtectedRoute>
    }

    
]}
    ]
  )
  
  

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <RouterProvider router={router} />
);