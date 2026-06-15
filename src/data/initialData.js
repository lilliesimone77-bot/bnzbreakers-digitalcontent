export const TEAM_MEMBERS = [
  { id: 1, name: "Alex Rivera", avatar: "AR", color: "#6366f1" },
  { id: 2, name: "Sam Chen", avatar: "SC", color: "#ec4899" },
  { id: 3, name: "Jordan Kim", avatar: "JK", color: "#f59e0b" },
  { id: 4, name: "Taylor Moss", avatar: "TM", color: "#10b981" },
];

export const STATUSES = ["Ideas", "Draft", "In Review", "Scheduled", "Published"];

export const CONTENT_TYPES = ["Blog Post", "Social Media", "Video", "Newsletter", "Infographic", "Podcast"];

export const initialContent = [
  {
    id: 1,
    title: "10 Tips for Content Batching",
    type: "Blog Post",
    status: "Published",
    assignee: 1,
    dueDate: "2026-06-10",
    tags: ["productivity", "content"],
    notes: "High performing post — repurpose for social.",
  },
  {
    id: 2,
    title: "Q3 Newsletter Draft",
    type: "Newsletter",
    status: "In Review",
    assignee: 2,
    dueDate: "2026-06-20",
    tags: ["newsletter", "quarterly"],
    notes: "",
  },
  {
    id: 3,
    title: "Brand Voice Refresh Video",
    type: "Video",
    status: "Draft",
    assignee: 3,
    dueDate: "2026-06-25",
    tags: ["brand", "video"],
    notes: "Needs B-roll footage.",
  },
  {
    id: 4,
    title: "Social Series: Behind the Scenes",
    type: "Social Media",
    status: "Draft",
    assignee: 4,
    dueDate: "2026-06-18",
    tags: ["social", "bts"],
    notes: "5-part series, Instagram Reels.",
  },
  {
    id: 5,
    title: "SEO Audit Infographic",
    type: "Infographic",
    status: "Scheduled",
    assignee: 1,
    dueDate: "2026-06-30",
    tags: ["seo", "design"],
    notes: "",
  },
  {
    id: 6,
    title: "Podcast: Content Trends 2026",
    type: "Podcast",
    status: "Ideas",
    assignee: null,
    dueDate: "",
    tags: ["podcast", "trends"],
    notes: "Pitch to marketing team first.",
  },
  {
    id: 7,
    title: "How-to Guide: Repurposing Content",
    type: "Blog Post",
    status: "Ideas",
    assignee: null,
    dueDate: "",
    tags: ["strategy"],
    notes: "",
  },
];

export const initialSocialPosts = {
  instagram: [
    { id: 1, title: "Behind the scenes — game day prep", caption: "The grind never stops 💪 #BNZBreakers", type: "Static", status: "draft", scheduledDate: "", scheduledTime: "", images: [] },
    { id: 2, title: "Player spotlight: week 3", caption: "Meet our star of the week!", type: "Carousel", status: "scheduled", scheduledDate: "2026-06-17", scheduledTime: "09:00", images: [] },
    { id: 3, title: "Fan Q&A compilation", caption: "You asked, we answered 🙌", type: "Video", status: "scheduled", scheduledDate: "2026-06-19", scheduledTime: "14:00", images: [] },
  ],
  tiktok: [
    { id: 1, title: "Training drill highlights", caption: "This drill = 🔥", type: "Video", status: "draft", scheduledDate: "", scheduledTime: "", images: [] },
    { id: 2, title: "Meet the team challenge", caption: "Get to know us!", type: "Video", status: "scheduled", scheduledDate: "2026-06-18", scheduledTime: "12:00", images: [] },
  ],
  facebook: [
    { id: 1, title: "Ticket giveaway — share to win", caption: "Tag a friend to win two tickets to our next home game!", type: "Static", status: "draft", scheduledDate: "", scheduledTime: "", images: [] },
    { id: 2, title: "Community event announcement", caption: "See you there 🏀", type: "Carousel", status: "scheduled", scheduledDate: "2026-06-20", scheduledTime: "10:00", images: [] },
  ],
  linkedin: [
    { id: 1, title: "Youth development program launch", caption: "We're proud to announce our new youth program in partnership with local schools.", type: "Static", status: "draft", scheduledDate: "", scheduledTime: "", images: [] },
    { id: 2, title: "Season wrap-up: by the numbers", caption: "What a season it's been.", type: "Video", status: "scheduled", scheduledDate: "2026-06-21", scheduledTime: "08:00", images: [] },
  ],
};
