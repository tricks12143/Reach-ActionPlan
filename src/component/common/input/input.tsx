import React, { useEffect, useState } from "react";
import { TextField } from "@fluentui/react/lib/TextField";
import styled from "styled-components";
import Loading from "../loading";
import { Icon } from "office-ui-fabric-react";
export interface IInput {
  defaultData: string;
  setValue: (val: string) => void;
  placeholder?: string;
  isSuccess?: boolean;
  isError?: boolean;
  isLoading?: boolean;
  label?: string;
  inputID: string;
}

const input = ({
  defaultData,
  setValue,
  placeholder,
  isSuccess,
  isError,
  isLoading,
  inputID,
  label,
}: IInput) => {
  const [myvalue, setMyValue] = useState<string>("");

  const onChangeText = (e) => {
    setMyValue(e.target.value);
    setValue(e.target.value);
  };

  const onClickInput = () => {
    const input = document.getElementById(inputID);
    input.focus();
  };

  useEffect(() => {
    setMyValue(defaultData);
  }, [defaultData]);

  return (
    <InputContainer>
      <TextField
        label={label}
        aria-label={placeholder}
        aria-labelledby={placeholder}
        id={inputID}
        name={inputID}
        defaultValue={defaultData}
        value={myvalue}
        onChange={onChangeText}
        placeholder={placeholder}
        onClick={onClickInput}
        aria-invalid="false"
      />
      {isLoading && <Loading />}
      {isSuccess && <Icon iconName="StatusCircleCheckmark" />}
      {isError && <Icon iconName="StatusCircleErrorX" />}
    </InputContainer>
  );
};

const InputContainer = styled.div`
  margin-bottom: 5px;
  input {
    padding: 10px;
    min-width: 180px;
  }
`;

export default input;
