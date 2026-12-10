import { useEffect } from "react";
import useStoriesStore from "@/stores/stories";
import WebsiteStoryCard from "@/components/WebsiteStoryCard";
import { trackWebsiteHandpickedStoryCardClicked } from "@/lib/website-analytics";
import { createStorySlug } from "@/lib/utils";
import RevealOnScroll from "./RevealOnScroll";

export default function HandpickedStories() {
  const { handpickedStories, fetchHandpickedStories } = useStoriesStore();

  useEffect(() => {
    fetchHandpickedStories();
  }, [fetchHandpickedStories]);

  function openStory(story) {
    trackWebsiteHandpickedStoryCardClicked(story._id, story.storyTitle);
    const slug = createStorySlug(story.storyTitle, story._id);
    window.open(`https://stories.yourhourapp.com/screentime/${slug}`, "_blank");
  }

  return handpickedStories.slice(0, 3).map(story => (
    <RevealOnScroll key={story._id}>
      <WebsiteStoryCard storyData={story} onClick={() => openStory(story)} />
    </RevealOnScroll>
  ));
}
