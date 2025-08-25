import React, { useState, useEffect } from "react";
import {
  Dropdown,
  DropdownMenuItemType,
  IDropdownOption,
  IDropdownStyles,
} from "@fluentui/react/lib/Dropdown";
import styled from "styled-components";

export interface ISelectEntity {
  defaultValue: any;
  label?: string;
  isMultipleSelect?: boolean;
  list: any;
  setValue: (val: any) => void;
}

const selects = ({
  defaultValue,
  label,
  isMultipleSelect,
  list,
  setValue,
}: ISelectEntity) => {
  const [selectedItem, setSelectedItem] = React.useState<IDropdownOption>();
  const [selectedKeys, setSelectedKeys] = React.useState<string[]>([]);

  const onChange = (
    event: React.FormEvent<HTMLDivElement>,
    item: IDropdownOption
  ): void => {
    if (isMultipleSelect && item) {
      const mySelectOpt = item.selected
        ? [...selectedKeys, item.key as string]
        : selectedKeys.filter((key) => key !== item.key);
      setSelectedKeys(mySelectOpt);
      setValue(mySelectOpt);
    } else {
      setSelectedItem(item);
      setValue(item.key);
    }
  };

  useEffect(() => {
    if (defaultValue && list) {
      if (isMultipleSelect) {
        setSelectedKeys(defaultValue);
      } else {
        const myItem = list.find((item) => {
          return item.key === defaultValue;
        });

        if (myItem) {
          setSelectedItem(myItem);
        }
      }
    }
  }, [defaultValue]);

  return (
    <SelectsContainer>
      <Dropdown
        multiSelect={isMultipleSelect}
        label={label}
        selectedKeys={selectedKeys}
        selectedKey={selectedItem ? selectedItem.key : undefined}
        // eslint-disable-next-line react/jsx-no-bind
        onChange={onChange}
        placeholder="Select an option"
        options={list}
      />
    </SelectsContainer>
  );
};
const SelectsContainer = styled.div`
  cursor: pointer;
  margin-bottom: 5px;
`;
export default selects;
