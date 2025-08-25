import React, { useEffect, useState } from "react";
import styled from "styled-components";

export interface IBooleanSwitch {
  label: string;
  bol: boolean;
  setBoolean: (bol: boolean) => void;
}

const booleanSwitch = ({ label, bol, setBoolean }: IBooleanSwitch) => {
  const [mybol, setMyBol] = useState<boolean>(bol);

  const onChangeBol = () => {
    setMyBol(!mybol);
    setBoolean(!mybol);
  };

  useEffect(() => {
    setMyBol(bol);
  }, [bol]);

  return (
    <SwitchContainer onClick={onChangeBol}>
      <SwitchInnerContainer>
        <label>{label}</label>
        <SwitchContent>
          <SwitchOn className={mybol ? "show" : ""} />{" "}
          <SwitchOff className={mybol ? "" : "show"} />
        </SwitchContent>
      </SwitchInnerContainer>
    </SwitchContainer>
  );
};

const SwitchContainer = styled.div`
  width: 200px;
  margin-bottom: 5px;
  padding: 5px 0;
`;

const SwitchInnerContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

const SwitchContent = styled.div`
  border: 2px solid #bababa;
  height: 20px;
  border-radius: 50px;
  width: 40px;
  position: relative;
`;

const SwitchOn = styled.div`
  background-color: #3c138f;
  height: 22px;
  width: 22px;
  border-radius: 50%;
  position: absolute;
  right: -1px;
  top: -1px;
  display: none;
  &.show {
    display: block;
  }
`;

const SwitchOff = styled.div`
  background-color: #c0c0c0;
  height: 22px;
  width: 22px;
  border-radius: 50%;
  position: absolute;
  left: -1px;
  top: -1px;
  display: none;
  &.show {
    display: block;
  }
`;

export default booleanSwitch;
