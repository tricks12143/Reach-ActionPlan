export const ReachEndpointEvents = (test?: string) => {
  return {
    Events: {
      listEvents: "/api/v1/events",
      listParticipants: "/feedback/registration/participants",
      registration: "/feedback/registration"
    },
    EventsVid: {
      Thumbanil: "/api/v1/events",
    },
    News: {
      listNews: "/api/v1/news",
      VidThumbnail: "/videos/banner/thumbnail",
      Feedback: "/feedback/"
    },
    Pages: {
      listPages: "/api/v1/pages",
    },
    PagesSearch: {
      listPages: "/api/v1/pages/search",
    },
    User: {
      users: "/api/v1/users",
      avatar: "/avatar/image",
    },
    CurrentUser: {
      user: "/api/v1/users/current",
      bookmark: "/bookmarks/",
      channels: "/channels",
      users: "/api/v1/users/",
      info: "/info",
      currentChannel: "/api/v1/users/current/channels"
    },
    Channels: {
      listChannel: "/api/v1/subscriptions/current/channels"
    },
    Keywords: {
      listKeyword: "/api/v1/keyword_groups/selected"
    },
    Posts: {
      list: "/api/v1/posts"
    },
    Weather: {
      list: "/v1/forecast.json"
    },
    Hyperfish: {
      exchange: "/auth/clients/omni-exchange",
      currentUser: "/external-users/current/me",
      searchUser: "/external-users/current",
      formField: "/field-schemas/default/combined",
      validation: "/validations/images",
      updateUserDetails: "/external-users/current/me",
      uploadImage: "/external-users/current/me/profile-picture",
      search: "/directory/people/search"
    },
    Graph: {
      tasks: "/v1.0/me/planner/tasks",
      plans: "/v1.0/me/planner/plans",
      users: "/v1.0/users",
      photo: "/photo/$value"
    }
  }
  
};