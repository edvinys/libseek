import {createRoot} from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import Front from './pages/Front'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout.tsx";
import BookAdd from "./pages/admin/BookAdd.tsx";
import "@coreui/coreui/dist/css/coreui.min.css";
import "../style.css";
import BookRemove from "./pages/admin/BookRemove.tsx";
import About from "./pages/About.tsx";
import FrontLayout from "./layouts/FrontLayout.tsx";
import Register from "./pages/Register.tsx";
import Reservations from "./pages/admin/Reservations.tsx";
import AuthorAdd from "./pages/admin/AuthorAdd.tsx";
import AuthorRemove from "./pages/admin/AuthorRemove.tsx";
import ForgotPassword from "./pages/ForgotPassword.tsx";
import RoleLayout from "./layouts/RoleLayout.tsx";
import RoleDashboard from "./pages/RoleDashboard.tsx";
import AuthProvider from "./auth/AuthContext.tsx";


createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <AuthProvider>
            <Routes>
                <Route element={<FrontLayout/>}>
                    <Route path="" element={<Front/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/forgot/password" element={<ForgotPassword/>}/>
                </Route>
                <Route element={<AdminLayout/>}>
                    <Route path="/book/add" element={<BookAdd/>}/>
                    <Route path="/book/remove" element={<BookRemove/>}/>
                    <Route path="/reservations" element={<Reservations/>}/>
                    <Route path="/author/add" element={<AuthorAdd/>}/>
                    <Route path="/author/remove" element={<AuthorRemove/>}/>
                </Route>
                {/* Both user and admin have a dashboard, decide which to use */}
                <Route element={<RoleLayout/>}>
                    <Route path="/dashboard" element={<RoleDashboard/>}/>
                </Route>
            </Routes>
        </AuthProvider>
    </BrowserRouter>
)
