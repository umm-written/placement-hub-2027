
import { arraysTopic } from "./arrays";
import { stringsTopic } from "./strings";
import { searchingTopic } from "./searching";
import { sortingTopic } from "./sorting";
import { hashMapsSetsTopic } from "./hashMapsSets";
import { twoPointersTopic } from "./twoPointers";

export const dsaTopics = [
  arraysTopic,
  stringsTopic,
  searchingTopic,
  sortingTopic,
  hashMapsSetsTopic,
  twoPointersTopic,
];

export function getDsaTopic(topicId) {
  return dsaTopics.find((topic) => topic.id === topicId) ?? null;
}
