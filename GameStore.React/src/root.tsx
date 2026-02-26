import {
  Outlet,
  Scripts,
  ScrollRestoration,
  Links,
  Meta,
  NavLink
} from "react-router";
import './styles/index.css';
import TopBar from "./Components/TopBar";

export default function Root() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <div className='w-dvw h-dvh'>
          <TopBar />
          
          <div className="flex">
            <Outlet />
          </div>
          <ScrollRestoration />
        </div>
        <div>
          <Scripts />
        </div>
      </body>
    </html>
  )
}