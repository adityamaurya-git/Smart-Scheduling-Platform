import { useNavigate } from "react-router-dom";
import { logoutAdmin } from "../services/api";

export const useLogout = () => {
    const navigate = useNavigate();

    return async () => {
        await logoutAdmin();
        navigate('/');
        window.location.reload();
    };
};
