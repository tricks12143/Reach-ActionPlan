import React from "react";
import styled from "styled-components";

const loading = () => {
  return <LoadingContent className="loader"></LoadingContent>;
};

const LoadingContent = styled.div`
  margin: auto;
  border: 5px solid #eaf0f6;
  border-radius: 50%;
  border-top: 5px solid #3d2982;
  width: 20px;
  height: 20px;
  animation: spinner 4s linear infinite;

  @keyframes spinner {
    0% {
      transform: rotate(0deg);
    }

    100% {
      transform: rotate(360deg);
    }
  }
`;

export default loading;
