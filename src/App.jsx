import { useState } from "react";
import Sidebar from "./components/Sidebar";
import HomePage from "./components/HomePage";
import OverviewPage from "./components/OverviewPage";
import BacklogView from "./components/BacklogView";
import InsightsView from "./components/InsightsView";
import PlayersView from "./components/PlayersView";
import TodoView from "./components/TodoView";
import TeamView from "./components/TeamView";
import SocialView from "./components/SocialView";
import { initialContent, initialSocialPosts } from "./data/initialData";
import "./App.css";

export default function App() {
  const [view, setView] = useState("home");
  const [content, setContent] = useState(initialContent);
  const [socialPosts, setSocialPosts] = useState(initialSocialPosts);

  const updatePlatformPosts = (platform, updater) =>
    setSocialPosts((prev) => ({ ...prev, [platform]: typeof updater === "function" ? updater(prev[platform]) : updater }));

  return (
    <div className="app">
      <Sidebar view={view} setView={setView} />
      <main className="main">
        {view === "home" && <HomePage />}
        {view === "kanban" && <OverviewPage content={content} setContent={setContent} socialPosts={socialPosts} updatePlatformPosts={updatePlatformPosts} />}
        {view === "ideation" && <BacklogView />}
        {view === "insights" && <InsightsView />}
        {view === "players" && <PlayersView />}
        {view === "todo" && <TodoView />}
        {view === "team" && <TeamView content={content} />}
        {["instagram", "tiktok", "facebook", "linkedin"].includes(view) && (
          <SocialView
            platform={view}
            posts={socialPosts[view]}
            setPosts={(updater) => updatePlatformPosts(view, updater)}
          />
        )}
      </main>
    </div>
  );
}
