import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layout/MainLayout.jsx'
import Home from './Components/Home.jsx'
import Login from './Components/Login.jsx'
import Register from './Components/Register.jsx'
import AuthProvider from './Contexts/AuthProvider.jsx'
import { ToastContainer } from 'react-toastify';
import AuthLayout from './layout/AuthLayout.jsx'
import CreateGroup from './Components/CreateGroup.jsx'
import AllGroups from './Components/AllGroups.jsx'
import MyGroups from './Components/MyGroups.jsx'
import GroupDetails from './Components/GroupDetails.jsx'
import PrivateRoute from './Contexts/PrivateRoute.jsx'
import UpdateGroup from './Components/UpdateGroup.jsx'
import Error from './Components/Error.jsx'


const router = createBrowserRouter([
  
  {
    path: "/",
    Component: MainLayout,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "createGroup",
        element: <PrivateRoute><CreateGroup></CreateGroup></PrivateRoute>
      },
      {
        path: "groups",
        loader: () => fetch("https://b11a10-server-side-prothush.vercel.app/groups"),
        Component: AllGroups
      },
      {
        path: "group/:id",
        loader: ({ params }) => fetch(`https://b11a10-server-side-prothush.vercel.app/groups/${params.id}`),
        element: <PrivateRoute><GroupDetails></GroupDetails></PrivateRoute>
      },
      {
        path: "myGroups",
        loader: () => fetch("https://b11a10-server-side-prothush.vercel.app/groups"),
        element: <PrivateRoute><MyGroups></MyGroups></PrivateRoute>
      },
      {
        path: "updateGroup/:id",
        loader: ({ params }) => fetch(`https://b11a10-server-side-prothush.vercel.app/groups/${params.id}`),
        element: <PrivateRoute><UpdateGroup></UpdateGroup></PrivateRoute>



      }

    ]
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login
      },
      {
        path: "/auth/register",
        Component: Register
      }

    ]
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ToastContainer />
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
