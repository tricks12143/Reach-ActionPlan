import { reachRequest } from "../../helper/request";
import { ReachEndpointEvents } from "./endpoints";

export const useGetChannels = async (token: string) => {
  return await reachRequest(token)
          .get(ReachEndpointEvents().Channels.listChannel)
          .then((res) =>
            {
              return res.data;
            }
          ).catch((err) => {return null});
}

export const useModifyUserChannels = async (token: string, data) => {
  return await reachRequest(token)
          .put(ReachEndpointEvents().CurrentUser.currentChannel, data)
          .then((res) =>
            {
              return res.data;
            }
          ).catch((err) => {return null});
}