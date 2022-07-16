import { ReactNode } from "react";
import styled from "styled-components";
import { Navbar } from "../Navbar";

const StyledLayout = styled.main`
  max-width: 120rem;
  margin: 6.4rem auto 0 auto;
  padding: 0 1.6rem;
`;

const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <>
      <Navbar />
      <StyledLayout>
        {children}
      </StyledLayout>
    </>
  )
}

export default Layout