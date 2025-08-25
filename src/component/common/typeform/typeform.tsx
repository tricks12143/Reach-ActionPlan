import React, { useState, useEffect } from "react";
import styled from "styled-components";
import {
  Widget,
  PopupButton,
  Sidetab,
  SliderButton,
} from "@typeform/embed-react";
import { useCurrentUser, useAuthenticationContext } from "@reach/core";
import { useModifyUserChannels } from "../../services/queries/useQuery";

export interface ITypeForm {
  background: string;
  colorText: string;
  label: string;
  type: string;
  formId: string;
  radius: string;
  dropshadow: boolean;
  channels: string[];
}

const typeform = ({
  background,
  colorText,
  label,
  type,
  formId,
  radius,
  dropshadow,
  channels,
}: ITypeForm) => {
  const [MyButton, setMyButton] = useState<any>();
  const [userChannels, setUserChannels] = useState<{ id: string }[]>();
  const user = useCurrentUser();
  const { onRequestToken } = useAuthenticationContext();

  const onButtonClick = async () => {
    await onRequestToken()
      .then((res) => {
        useModifyUserChannels(res, userChannels)
          .then((ChannelsRes) => {})
          .catch((err) => {
            console.log("useModifyUserChannels error: ", err);
          });
      })
      .catch((err) => {
        console.log("onRequestToken error: ", err);
      });
  };

  const organizeUserChannels = () => {
    let newUserChannels: { id: string }[] = [];
    if (user?.channels?.length > 0) {
      user.channels.forEach((channel) => {
        newUserChannels.push({ id: channel.id });
      });
    }

    if (channels?.length > 0) {
      channels.forEach((channel) => {
        newUserChannels.push({ id: channel });
      });
    }

    setUserChannels(newUserChannels);
  };

  useEffect(() => {
    organizeUserChannels();
  }, [channels]);

  useEffect(() => {
    switch (type) {
      case "popup":
        setMyButton(
          <PopupButton
            className={
              "ms-bgColor-themePrimary ms-fontColor-onPrimary" +
              (dropshadow ? " drop-shadow" : "")
            }
            style={{
              backgroundColor: background,
              color: colorText,
              borderRadius: radius,
            }}
            id={formId}
            onReady={onButtonClick}
          >
            {label}
          </PopupButton>
        );
        break;
      case "sidetab":
        setMyButton(
          <Sidetab
            id={formId}
            buttonText={label}
            onReady={onButtonClick}
          ></Sidetab>
        );
        break;
      case "slider":
        setMyButton(
          <SliderButton
            className={
              "ms-bgColor-themePrimary ms-fontColor-onPrimary" +
              (dropshadow ? " drop-shadow" : "")
            }
            style={{
              backgroundColor: background,
              color: colorText,
              borderRadius: radius,
            }}
            id={formId}
            onReady={onButtonClick}
          >
            {label}
          </SliderButton>
        );
        break;
      default:
        setMyButton(
          <PopupButton
            className={
              "ms-bgColor-themePrimary ms-fontColor-onPrimary" +
              (dropshadow ? " drop-shadow" : "")
            }
            style={{
              backgroundColor: background,
              color: colorText,
              borderRadius: radius,
            }}
            id={formId}
            onReady={onButtonClick}
          >
            {label}
          </PopupButton>
        );
        break;
    }
  }, [type, background, colorText, label, dropshadow]);
  return (
    <TypeFormContainer onClick={onButtonClick}>{MyButton}</TypeFormContainer>
  );
};

const TypeFormContainer = styled.div`
  button {
    font-size: 18px;
    padding: 10px 25px;
    border: none;
    cursor: pointer;
  }
`;

export default typeform;
