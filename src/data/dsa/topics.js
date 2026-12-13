
import { arraysTopic } from "./arrays";
import { stringsTopic } from "./strings";
import { searchingTopic } from "./searching";

export const dsaTopics = [
  arraysTopic,
  stringsTopic,
  searchingTopic,
];

export function getDsaTopic(topicId) {
  return dsaTopics.find((topic) => topic.id === topicId) ?? null;
}
