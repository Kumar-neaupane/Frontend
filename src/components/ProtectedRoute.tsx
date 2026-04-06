import { Navigate } from "react-router-dom";
import type { ReactElement } from "react";

interface Props {
      children: ReactElement;
}

export default function ProtectedRoute({ children }: Props) {
      const token = localStorage.getItem("accessToken");

      if (!token) return <Navigate to="/login" />;

      return children;
}