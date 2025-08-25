import React, { useState, Fragment, useEffect, useRef } from "react";
import styled from "styled-components";
import { Icon } from "office-ui-fabric-react";
import { useClickOutside } from "../hooks/useOnClickOutside";

interface ModalProps
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  isDisplay: boolean;
  onClickClose?: (bol: boolean) => void;
}

const Modal = ({ isDisplay, children, onClickClose }: ModalProps) => {
  const [show, setShow] = useState<boolean>(false);
  const wrapperRef = useRef(null);

  const onClose = () => {
    if (onClickClose) {
      onClickClose(!show);
      setShow(!show);
    }
  };

  useClickOutside(wrapperRef, onClose);

  useEffect(() => {
    setShow(isDisplay);
  }, [isDisplay]);

  return (
    <Fragment>
      {show ? (
        <ReachModalSection>
          <ReachModalContainer>
            <ReachInnerContainer ref={wrapperRef}>
              <ReachModalCloseContainer>
                <ReachModalClose onClick={onClose}>
                  <Icon iconName="Cancel" />
                </ReachModalClose>
              </ReachModalCloseContainer>
              {children}
            </ReachInnerContainer>
          </ReachModalContainer>
        </ReachModalSection>
      ) : null}
    </Fragment>
  );
};

const ReachModalClose = styled.div`
  position: absolute;
  right: 0px;
  top: 0px;
  cursor: pointer;v
`;

const ReachModalCloseContainer = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
`;

const ReachInnerContainer = styled.div`
  background-color: #fff;
  padding: 50px 25px;
  border-radius: 12px;
  position: relative;
`;

const ReachModalContainer = styled.div`
  min-width: 1000px;
  width: 46%;
  max-width: 1290px;
  margin: 0px 10px;
  padding: 50px 0px;
`;

const ReachModalSection = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: rgb(0 0 0 / 16%);
  display: grid;
  align-items: center;
  justify-items: center;
  z-index: 1000;
  overflow-y: auto;
`;

export default Modal;
