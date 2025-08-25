import React, { useRef, useEffect, useState } from "react";
import styled from "styled-components";
import {
  IFormDataEntity,
  IChannelsEntity,
  IOptionsEntity,
} from "../services/type.interface";
import Typeform from "../common/typeform/typeform";
import Select from "../common/select/selects";
import InputComponent from "../common/input/input";
import BooleanSwitch from "../common/switch/booleanSwitch";
import { usePluginSettings, useAuthenticationContext } from "@reach/core";
import {
  usePluginSubscriptionStore,
  usePluginSubscriptionStoreValue,
} from "@reach/core";
import { Icon } from "office-ui-fabric-react";
import { useClickOutside } from "../hooks/useOnClickOutside";
import Loading from "../common/loading";
import Modal from "../common/Modal";
import { typeFormTypes, typeFormList } from "../services/typeFornData";
import { useGetChannels } from "../services/queries/useQuery";

export interface IFormEntity {
  isEditMode: boolean;
  componentInstanceId: string;
}

const forms = ({ isEditMode, componentInstanceId }: IFormEntity) => {
  const [ChannelsOptions, setChannelsOptions] = useState<IOptionsEntity[]>();
  const [CurrentChannels, setCurrentChannels] = useState<string[]>();
  const [showEdit, setshowEdit] = useState<boolean>(false);
  const [formID, setformID] = useState<string>("");
  const [bgColor, setbgColor] = useState<string>("");
  const [textColor, settextColor] = useState<string>("");
  const [dropshadow, setdropshadow] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);
  const [successMsg, setSuccessMsg] = useState<string>("");
  const [type, settype] = useState<string>("popup");
  const [label, setlabel] = useState<string>("View Website Here");
  const [FormData, setFormData] = useState<IFormDataEntity>({
    background: "",
    colorText: "",
    label: "View Website Here",
    radius: "0px",
    type: "popup",
    formId: "",
    dropshadow: false,
    channels: [],
  });
  const wrapperRef = useRef(null);

  const { onRequestToken } = useAuthenticationContext();

  const onClose = () => {
    setshowEdit(false);
  };

  useClickOutside(wrapperRef, onClose);

  const {
    get: getMyStorage,
    set: setMyStorage,
    delete: deleteMyStorage,
  } = usePluginSubscriptionStore();

  const { formName } = usePluginSettings<{ formName: string }>();
  const pluginKey = componentInstanceId + formName;

  const onChangeValue = (val, type) => {
    let newForm = FormData;
    switch (type) {
      case "formid":
        setformID(val);
        newForm.formId = val;
        break;
      case "type":
        settype(val);
        newForm.type = val;
        break;
      case "label":
        setlabel(val);
        newForm.label = val;
        break;
      case "dropshadow":
        setdropshadow(val);
        newForm.dropshadow = val;
        break;
      case "bgcolor":
        setbgColor(val);
        newForm.background = val;
        break;
      case "textcolor":
        settextColor(val);
        newForm.colorText = val;
        break;
      case "channels":
        setCurrentChannels(val);
        newForm.channels = val;
        break;
      default:
        break;
    }
    setFormData(newForm);
  };

  const onClickSubmit = async () => {
    if (!isLoading) {
      setSuccessMsg("");
      setIsLoading(true);
      const strForm = JSON.stringify(FormData);
      await setMyStorage(pluginKey, strForm)
        .then((res) => {
          setTimeout(() => {
            setSuccessMsg("Success");
            setIsLoading(false);
          }, 1000);
        })
        .catch((err) => {
          setTimeout(() => {
            setSuccessMsg("Error");
            setIsLoading(false);
          }, 1000);
        });
    }
  };

  const fetchStorage = () => {
    return new Promise(function (resolve, reject) {
      getMyStorage(pluginKey)
        .then((res) => {
          resolve(res);
        })
        .catch((err) => {
          reject(err);
        });
    });
  };

  const setInitLoading = () => {
    setTimeout(() => {
      setIsInitializing(false);
    }, 1000);
  };

  const MutateChannelsOptions = (res: IChannelsEntity[]) => {
    let newChannels: IOptionsEntity[] = [];
    res.forEach((channel) => {
      newChannels.push({
        key: channel.id,
        text: channel.name,
      });
    });

    return newChannels;
  };

  const getChannels = async () => {
    await onRequestToken()
      .then((res) => {
        useGetChannels(res)
          .then((ChannelsRes) => {
            const newChanOpt = MutateChannelsOptions(ChannelsRes);
            setChannelsOptions(newChanOpt);
          })
          .catch((err) => {
            console.log("useGetChannels error: ", err);
          });
      })
      .catch((err) => {
        console.log("onRequestToken error: ", err);
      });
  };

  const getFormData = async () => {
    await fetchStorage()
      .then((res: string) => {
        const myjson = JSON.parse(res);
        console.log("getFormData: ", myjson);
        setFormData(myjson);

        setformID(myjson?.formId);
        setdropshadow(myjson?.dropshadow);
        settype(myjson?.type);
        setlabel(myjson?.label);
        setbgColor(myjson?.background);
        settextColor(myjson?.colorText);
        setCurrentChannels(myjson?.channels ? myjson?.channels : null);
        setInitLoading();
      })
      .catch((err) => {
        setInitLoading();
      });
  };

  useEffect(() => {
    getFormData();
    if (isEditMode) {
      getChannels();
    }
  }, []);

  return (
    <FormContainer>
      <FormContentContainer ref={wrapperRef}>
        {isInitializing ? (
          <Loading />
        ) : (
          <Typeform
            background={FormData.background}
            colorText={FormData.colorText}
            formId={FormData.formId}
            label={FormData.label ? FormData.label : "View Website Here"}
            type={FormData.type ? FormData.type : "popup"}
            radius={FormData.radius}
            dropshadow={FormData.dropshadow}
            channels={FormData.channels}
          />
        )}

        {isEditMode && (
          <EditModeContainer>
            <IconContainer onClick={() => setshowEdit(!showEdit)}>
              <Icon iconName="Edit" />
            </IconContainer>
          </EditModeContainer>
        )}
        {isEditMode && (
          <ModificationContainer className={showEdit ? "show" : ""}>
            <CloseModalBtn onClick={() => setshowEdit(!showEdit)}>
              <Icon iconName="Cancel" onClick={() => setshowEdit(!showEdit)} />
            </CloseModalBtn>
            <InputComponent
              label="Form ID"
              defaultData={formID}
              setValue={(val) => {
                onChangeValue(val, "formid");
              }}
              placeholder="Form ID Here"
              inputID={componentInstanceId + "-input-form"}
            />
            <InputComponent
              label="Button Text"
              defaultData={label}
              setValue={(val) => {
                onChangeValue(val, "label");
              }}
              placeholder="Button Text Here"
              inputID={componentInstanceId + "-input-label"}
            />
            <Select
              list={ChannelsOptions}
              isMultipleSelect={true}
              label="Channel Associated with this Button"
              defaultValue={CurrentChannels}
              setValue={(val) => onChangeValue(val, "channels")}
            />
            <Select
              list={typeFormList}
              label="Button Type"
              defaultValue={type}
              setValue={(val) => onChangeValue(val, "type")}
            />
            <InputComponent
              label="Background Color"
              defaultData={bgColor}
              setValue={(val) => {
                onChangeValue(val, "bgcolor");
              }}
              placeholder="Background Color Ex: #3c138f"
              inputID={componentInstanceId + "-input-bgcolor"}
            />
            <InputComponent
              label="Text Color"
              defaultData={textColor}
              setValue={(val) => {
                onChangeValue(val, "textcolor");
              }}
              placeholder="Text Color Ex: #3c138f"
              inputID={componentInstanceId + "-input-textcolor"}
            />
            <BooleanSwitch
              label="Drop Shadow"
              bol={dropshadow}
              setBoolean={(val) => onChangeValue(val, "dropshadow")}
            />
            <BtnContainer>
              <SubmitBtn
                className={isLoading ? "disabled" : ""}
                onClick={onClickSubmit}
              >
                {isLoading ? <Loading /> : "Submit"}
              </SubmitBtn>
              <SuccessContainer
                className={
                  successMsg.toLowerCase() === "success"
                    ? "success"
                    : successMsg.toLowerCase() === "error"
                    ? "error"
                    : ""
                }
              >
                {successMsg}
              </SuccessContainer>
            </BtnContainer>
          </ModificationContainer>
        )}
      </FormContentContainer>
    </FormContainer>
  );
};

const SuccessContainer = styled.span`
  display: flex;
  align-items: center;
  margin-left: 15px;

  &.success {
    color: green;
  }

  &.error {
    color: reds;
  }
`;

const BtnContainer = styled.div`
  display: flex;
`;

const SubmitBtn = styled.button`
  padding: 10px 20px;
  border: none;
  background-color: #3c138f;
  color: #fff;
  cursor: pointer;
  &.disabled {
    background-color: #c4c4c4;
    cursor: no-drop;
  }
  div {
    width: 5px;
    height: 5px;
  }
`;

const EditModeContainer = styled.div`
  position: relative;
`;

const CloseModalBtn = styled.div`
  cursor: pointer;
  position: absolute;
  right: 6px;
  top: 6px;
`;

const ModificationContainer = styled.div`
  position: absolute;
  top: 48px;
  left: 0px;
  background-color: #fff;
  z-index: 10;
  padding: 20px;
  padding-top: 35px;
  box-shadow: 0px 3px 6px #c4c4c4;
  display: none;
  width: 250px;
  &.show {
    display: block;
  }
`;

const IconContainer = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 10px;
  cursor: pointer;
  position: relative;
`;

const FormContentContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  position: relative;
`;

const FormContainer = styled.div``;

export default forms;
