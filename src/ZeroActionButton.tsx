import { FC, useEffect, useState } from "react";
import styled from "styled-components";
import {
  EmbeddedPluginProps,
  useCurrentUser,
  usePluginSettings,
} from "@reach/core";
import {
  Widget,
  PopupButton,
  Sidetab,
  SliderButton,
} from "@typeform/embed-react";
import Forms from "./component/forms/forms";
import "./styles/mystyles.css";

export const ZeroActionButton: FC<EmbeddedPluginProps> = ({
  isEditMode,
  pluginId,
  componentName,
  componentInstanceId,
}) => {
  return (
    <Host>
      <Container>
        <Forms
          isEditMode={isEditMode}
          componentInstanceId={componentInstanceId}
        />
      </Container>
    </Host>
  );
};

const Host = styled.div``;

const Container = styled.div`
  display: flex;
  max-width: 800px;
  margin: 0 auto;
  flex-direction: column;
`;
