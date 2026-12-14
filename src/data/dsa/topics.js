
import { arraysTopic } from "./arrays";
import { stringsTopic } from "./strings";
import { searchingTopic } from "./searching";
import { sortingTopic } from "./sorting";
import { hashMapsSetsTopic } from "./hashMapsSets";
import { twoPointersTopic } from "./twoPointers";
import { slidingWindowTopic } from "./slidingWindow";
import { recursionBacktrackingTopic } from "./recursionBacktracking";
import { linkedListsTopic } from "./linkedLists";
import { stacksQueuesTopic } from "./stacksQueues";

export const dsaTopics = [
  arraysTopic,
  stringsTopic,
  searchingTopic,
  sortingTopic,
  hashMapsSetsTopic,
  twoPointersTopic,
  slidingWindowTopic,
  recursionBacktrackingTopic,
  linkedListsTopic,
  stacksQueuesTopic,
];

export function getDsaTopic(topicId) {
  return dsaTopics.find((topic) => topic.id === topicId) ?? null;
}
