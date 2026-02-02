import styled from "styled-components";
import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const FullPage = styled.div`
  display: flex;
  height: 100vh;
  background-color: var(--color-grey-50);
  align-items: center;
  justify-content: center;
`;

function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  //1load authenticated user
  const { isPending, user, isAuthenticated } = useUser();

  //2. if there are no authenticated user, redirect back to login
  useEffect(() => {
    if (!isAuthenticated && isPending) navigate("/login");
  }, [isAuthenticated, navigate, isPending]);

  //3. while loading show a spinner
  if (isPending)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  //4 isAuthenticated?

  if (isAuthenticated) return children;
}

export default ProtectedRoute;

//navigate function is used in a callback functions or useEffect, not allowed to be called in top level component
