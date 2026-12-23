// Addresses and build identities are supplied by the installer, never by an archive.
import {checkFlash, checkRom, flashDigest, bootPlan, words, questwheel046,questwheel045,questwheel044,questwheel043,questwheel042,questwheel041,questwheel040,questwheel039,questwheel038,questwheel037,questwheel036, questwheel035, questwheel034, questwheel033, questwheel032, questwheel031, questwheel030, questwheel029, questwheel028, questwheel027, questwheel026, questwheel025, questwheel024, prelaunch, launch, offlinePack, gestures, questwheel014, questwheel015, questwheel016, questwheel017, questwheel021, release} from "./update.mjs";
import {digest} from "./factory.mjs";

// Qualification build; the public installer target is selected independently.
export const guardCandidate = {"version": "0.1.23", "buildId": "3e8bed975", "size": 3135888, "md5": "9f6f49c823e212ffdb257332bbc606b0"};

const builds = [questwheel046,questwheel045,questwheel044,questwheel043,questwheel042,questwheel041,questwheel040,questwheel039,questwheel038,questwheel037,questwheel036,questwheel035,questwheel034,questwheel033,questwheel032,questwheel031,questwheel030,questwheel029,questwheel028,questwheel027,questwheel026,questwheel025,questwheel024,guardCandidate,prelaunch, launch, offlinePack, gestures, questwheel014, questwheel015, questwheel016, questwheel017, questwheel021, release];
// Each forward edge names exact builds and the data conversion the target runs.
// Adding a new target to the download catalog must never create an import route.
const migrations = new Map([
  ["92320d212/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["80f6c8d2a/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["f24f1f2dc/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["099c1a470/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["942334ed4/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["fc99e1d80/c1cb15498", "preserve-session-v7-clock-and-party-banks"],
  ["80f6c8d2a/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["f24f1f2dc/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["099c1a470/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["942334ed4/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["80f6c8d2a/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["f24f1f2dc/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["099c1a470/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["942334ed4/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["fc99e1d80/92320d212", "preserve-session-v7-clock-and-party-banks"],
  ["80f6c8d2a/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["f24f1f2dc/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["099c1a470/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["942334ed4/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/fc99e1d80", "preserve-session-v7-clock-and-party-banks"],
  ["f24f1f2dc/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["099c1a470/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["942334ed4/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/80f6c8d2a", "preserve-session-v7-clock-and-party-banks"],
  ["099c1a470/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["942334ed4/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/f24f1f2dc", "preserve-session-v7-clock-and-party-banks"],
  ["942334ed4/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/099c1a470", "preserve-session-v7-clock-and-party-banks"],
  ["1673b2cbe/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/942334ed4", "preserve-session-v7-clock-and-party-banks"],
  ["c2f7c710d/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/1673b2cbe", "preserve-session-v7-clock-and-party-banks"],
  ["06342f19d/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/c2f7c710d", "preserve-session-v7-clock-and-party-banks"],
  ["72f2f1713/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/06342f19d", "preserve-session-v7-clock-and-party-banks"],
  ["a6536ad7a/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/72f2f1713", "preserve-session-v7-clock-and-party-banks"],
  ["de30bb81b/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/a6536ad7a", "preserve-session-v7-clock-and-party-banks"],
  ["062e3ee2b/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/de30bb81b", "preserve-session-v7-clock-and-party-banks"],
  ["8c9c8b005/062e3ee2b", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/062e3ee2b", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/062e3ee2b", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/062e3ee2b", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/062e3ee2b", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/062e3ee2b", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/062e3ee2b", "preserve-session-v7-clock-and-party-banks"],
  ["2ecfcb14b/8c9c8b005", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/8c9c8b005", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/8c9c8b005", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/8c9c8b005", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/8c9c8b005", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/8c9c8b005", "preserve-session-v7-clock-and-party-banks"],
  ["d9a8c85c4/2ecfcb14b", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/2ecfcb14b", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/2ecfcb14b", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/2ecfcb14b", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/2ecfcb14b", "preserve-session-v7-clock-and-party-banks"],
  ["d09de7749/d9a8c85c4", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/d9a8c85c4", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/d9a8c85c4", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/d9a8c85c4", "preserve-session-v7-clock-and-party-banks"],
  ["26d25c4cf/d09de7749", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/d09de7749", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/d09de7749", "preserve-session-v7-clock-and-party-banks"],
  ["f250d22d7/26d25c4cf", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/26d25c4cf", "preserve-session-v7-clock-and-party-banks"],
  ["7d09f6f80/f250d22d7", "preserve-session-v7-clock-and-party-banks"],
  ["0485c7e89/7d09f6f80", "preserve-session-v7-add-local-timer-bank"],
  ["de710d9a1/0485c7e89", "preserve-session-v7"],
  ["3e8bed975/de710d9a1", "preserve-session-v7"],
  ["a7b3baaeb/3e8bed975", "preserve-session-v7"],
  ["2cfdf2195/a7b3baaeb", "session-v6-to-v7-on-save"],
  ["fe8370202/a7b3baaeb", "preserve-session-v7"],
  ["936b8a358/a7b3baaeb", "preserve-session-v7"],
  ["b66bc9949/a7b3baaeb", "preserve-session-v7"],
  ["fe467dca4/a7b3baaeb", "preserve-session-v7"],
  ["a4311e3f0/a7b3baaeb", "preserve-session-v7"],
  ["28a1490c2/a7b3baaeb", "preserve-session-v7"],
  ["5f40fe6fc/a7b3baaeb", "preserve-session-v7"],
  ["464e51083/a7b3baaeb", "preserve-session-v7"],
  ["2cfdf2195/464e51083", "session-v6-to-v7-on-save"],
  ["fe8370202/464e51083", "preserve-session-v7"],
  ["936b8a358/464e51083", "preserve-session-v7"],
  ["b66bc9949/464e51083", "preserve-session-v7"],
  ["fe467dca4/464e51083", "preserve-session-v7"],
  ["a4311e3f0/464e51083", "preserve-session-v7"],
  ["28a1490c2/464e51083", "preserve-session-v7"],
  ["5f40fe6fc/464e51083", "preserve-session-v7"],
  ["2cfdf2195/5f40fe6fc", "session-v6-to-v7-on-save"],
  ["fe8370202/5f40fe6fc", "preserve-session-v7"],
  ["936b8a358/5f40fe6fc", "preserve-session-v7"],
  ["b66bc9949/5f40fe6fc", "preserve-session-v7"],
  ["fe467dca4/5f40fe6fc", "preserve-session-v7"],
  ["a4311e3f0/5f40fe6fc", "preserve-session-v7"],
  ["28a1490c2/5f40fe6fc", "preserve-session-v7"],
  ["2cfdf2195/28a1490c2", "session-v6-to-v7-on-save"],
  ["fe8370202/28a1490c2", "preserve-session-v7"],
  ["936b8a358/28a1490c2", "preserve-session-v7"],
  ["b66bc9949/28a1490c2", "preserve-session-v7"],
  ["fe467dca4/28a1490c2", "preserve-session-v7"],
  ["a4311e3f0/28a1490c2", "preserve-session-v7"],
  ["2cfdf2195/a4311e3f0", "session-v6-to-v7-on-save"],
  ["fe8370202/a4311e3f0", "preserve-session-v7"],
  ["936b8a358/a4311e3f0", "preserve-session-v7"],
  ["b66bc9949/a4311e3f0", "preserve-session-v7"],
  ["fe467dca4/a4311e3f0", "preserve-session-v7"],
  ["2cfdf2195/fe467dca4", "session-v6-to-v7-on-save"],
  ["fe8370202/fe467dca4", "preserve-session-v7"],
  ["936b8a358/fe467dca4", "preserve-session-v7"],
  ["b66bc9949/fe467dca4", "preserve-session-v7"],
  ["2cfdf2195/fe8370202", "session-v6-to-v7-on-save"],
  ["2cfdf2195/936b8a358", "session-v6-to-v7-on-save"],
  ["fe8370202/936b8a358", "preserve-session-v7"],
  ["2cfdf2195/b66bc9949", "session-v6-to-v7-on-save"],
  ["fe8370202/b66bc9949", "preserve-session-v7"],
  ["936b8a358/b66bc9949", "preserve-session-v7"],
]);
const ranges = [{name:"settings",at:0x9000,length:0x5000},{name:"characters",at:0x610000,length:0x9e0000}];
const blockSize = 65536;
const erasedBlock = "ecb99e6ffea7be1e5419350f725da86b";
const magic = new TextEncoder().encode("DIALDATA1");
const payloadSize = ranges.reduce((n,r)=>n+r.length,0);
const headerLimit = 16000;
export const maxArchive = magic.length + 16 + 12 + 16 + 4 + headerLimit + payloadSize;
const macPattern = /^([A-F0-9]{2}:){5}[A-F0-9]{2}$/;
const hex32 = /^[0-9a-f]{32}$/;
const report = () => {};

export function supported(app) {
  return app?.channel==="release" && app.validity===2 && app.stage===0 && ["app0","app1"].includes(app.slot) &&
    builds.some(b=>b.version===app.version && b.buildId===app.buildId);
}
function approved(version,buildId) {
  return builds.find(b=>b.version===version && b.buildId===buildId);
}
// Across the launch boundary, the 0.1.11 production reader migrates the
// 0.1.10 v6 session (including Undo) when it next saves. The reverse is unsafe.
export function migration(source,target) {
  const from=approved(source.version,source.buildId),to=approved(target.version,target.buildId);
  if (!from || !to || (from!==to && !migrations.has(from.buildId+"/"+to.buildId)))
    throw Error("This export has no supported migration to the installed firmware.");
  return from===to ? "Restore" : "Migrate";
}
async function read64(loader,at) {
  const bytes=await loader.checkCommand("read player data",0x0e,words(at,64),0,64);
  if (!(bytes instanceof Uint8Array) || bytes.length!==64) throw Error("Incomplete USB read. Keep the dial connected and retry.");
  return bytes;
}
export async function identify(loader,expected) {
  await checkRom(loader);
  const mac=(await loader.chip.readMac(loader)).toUpperCase();
  if(!macPattern.test(mac) || (expected?.mac && expected.mac!==mac))throw Error("This file belongs to a different dial.");
  const cleanBoot=await flashDigest(loader,0,0x8000,"Questwheel bootloader")==="15bf2a1f056b4eabbc98313956c90ffd";
  if(!cleanBoot)await checkFlash(loader,0,0x7000,"4b64a273ce69582547425a82043a0e84","Questwheel bootloader prefix");
  await checkFlash(loader,0x8000,4096,"e26072f13a22f8f614b8e8b48bd41d7a","Questwheel partition map");
  const records=[];
  for(const at of [0xe000,0xf000])records.push((await read64(loader,at)).slice(0,32));
  let slot;
  for(const candidate of ["app0","app1"]){
    try{bootPlan(records,candidate);slot=candidate;break;}catch{/* Try the other slot. */}
  }
  if(!slot || (expected?.slot && expected.slot!==slot))throw Error("The installed boot selection could not be confirmed.");
  for(const build of builds){
    if(!cleanBoot && build!==guardCandidate && build!==questwheel024 && build!==questwheel025)continue;
    if(expected?.buildId && (build.buildId!==expected.buildId || build.version!==expected.version))continue;
    const at=slot==="app0"?0x10000:0x310000;
    if(await flashDigest(loader,at,build.size,"installed firmware")===build.md5)
      return {mac,slot,version:build.version,buildId:build.buildId};
  }
  throw Error("This firmware has no supported player-data transfer path.");
}
async function readRegion(loader,r,progress) {
  const data=new Uint8Array(r.length);
  for(let i=0;i<r.length;i+=blockSize){
    const size=Math.min(blockSize,r.length-i);
    const hash=await flashDigest(loader,r.at+i,size,r.name);

    if(size===blockSize && hash===erasedBlock)data.fill(0xff,i,i+size);
    else for(let pos=i;pos<i+size;pos+=64)data.set(await read64(loader,r.at+pos),pos);
    progress(r.name,(i+size)/r.length);
  }
  return data;
}
export async function snapshot(loader,expected,progress=report){
  const identity=await identify(loader,expected);
  const meta={format:1,board:"waveshare-esp32-s3-knob-touch-lcd-1.8",layout:"companion-fat-v1",
    ...identity,created:new Date().toISOString(),parts:[]};
  const parts=[];
  for(const r of ranges){
    const first=await readRegion(loader,r,(name,p)=>progress("Reading "+name,p));
    const check=await readRegion(loader,r,(name,p)=>progress("Verifying "+name,p));
    const sha=await digest(first);
    if(await digest(check)!==sha)
      throw Error("The two reads differed. Keep the dial connected and export again.");
    meta.parts.push({name:r.name,sha,md5:await flashDigest(loader,r.at,r.length,r.name)});
    parts.push(first);
  }
  return {meta,parts};
}

async function keyFor(pass,salt){
  if(typeof pass!=="string" || !pass.length)throw Error("Enter the export password.");
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:600000,salt},key,
    {name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
export async function seal(archive,pass){
  if(pass.length<8)throw Error("Use an export password of at least eight characters.");
  const header=new TextEncoder().encode(JSON.stringify(archive.meta));
  if(header.length>headerLimit)throw Error("Archive metadata is too large.");
  const plain=new Uint8Array(4+header.length+payloadSize);
  new DataView(plain.buffer).setUint32(0,header.length,true);
  plain.set(header,4);let pos=4+header.length;
  for(const part of archive.parts){plain.set(part,pos);pos+=part.length;}
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:magic},await keyFor(pass,salt),plain);
  return new Blob([magic,salt,iv,cipher],{type:"application/octet-stream"});
}
export async function unseal(file,pass){
  if(file.size>maxArchive || file.size<payloadSize+magic.length+48)throw Error("Choose a complete Questwheel player-data export.");
  const encoded=new Uint8Array(await file.arrayBuffer());
  if(!magic.every((b,i)=>encoded[i]===b))throw Error("Unrecognized player-data file version.");
  const salt=encoded.slice(magic.length,magic.length+16),iv=encoded.slice(magic.length+16,magic.length+28);
  let plain;
  try{plain=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv,additionalData:magic},await keyFor(pass,salt),encoded.subarray(magic.length+28)));}
  catch{throw Error("The password is incorrect or the export was damaged.");}
  const length=new DataView(plain.buffer).getUint32(0,true);
  if(!length || length>headerLimit || plain.length!==4+length+payloadSize)throw Error("Invalid player-data layout.");
  const meta=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(plain.subarray(4,4+length)));
  if(meta?.format!==1 || meta.board!=="waveshare-esp32-s3-knob-touch-lcd-1.8" || meta.layout!=="companion-fat-v1" ||
    !approved(meta.version,meta.buildId) || !macPattern.test(meta.mac) || !Number.isFinite(Date.parse(meta.created)) ||
    !Array.isArray(meta.parts) || meta.parts.length!==ranges.length)throw Error("Unsupported export, device or firmware.");
  const parts=[];let pos=4+length;
  for(const [i,r] of ranges.entries()){
    const info=meta.parts[i],data=plain.subarray(pos,pos+r.length);pos+=r.length;
    if(info?.name!==r.name || !hex32.test(info.md5) ||
       await digest(data)!==info.sha)throw Error("The saved "+r.name+" data failed verification.");
    parts.push(data);
  }
  return {meta,parts};
}
export async function checkCurrent(loader,identity,receipt){
  if(!receipt || receipt.mac!==identity.mac || receipt.buildId!==identity.buildId || receipt.version!==identity.version || receipt.parts?.length!==ranges.length)
    throw Error("First save and verify a fresh export from this dial.");
  for(const [i,r] of ranges.entries()){
    if(await flashDigest(loader,r.at,r.length,r.name)!==receipt.parts[i].md5)
      throw Error("The dial changed since your export. Save a new copy before continuing.");
  }
}
export async function restore(loader,archive,expected,current,progress=report,guard, retry=false){
  const target=await identify(loader,{...expected,mac:archive.meta.mac});
  migration(archive.meta,target);
  if(retry){
    if(!guard || !current || current.meta.mac!==target.mac || current.meta.buildId!==target.buildId)
      throw Error("Retry requires the original verified export and the same dial.");
  }else await checkCurrent(loader,target,current?.meta);

  loader.FLASH_WRITE_SIZE=0x400;
  const protectedBuild=[guardCandidate,questwheel024,questwheel025].some(build=>build.buildId===target.buildId);
  const erased=new Uint8Array(4096).fill(255);
  const erasedHash="6ae59e64850377ee5470c854761551ea";
  async function writeGuard(bytes,expectedHash){
    await loader.writeFlash({eraseAll:false,compress:true,flashMode:"keep",flashFreq:"keep",flashSize:"keep",
      fileArray:[{address:0x7000,data:bytes}]});
    await checkFlash(loader,0x7000,4096,expectedHash,"restore guard");
  }
  // Never erase an existing marker while the files or settings may be torn.
  let held=protectedBuild && await flashDigest(loader,0x7000,4096,"restore guard")!==erasedHash;
  if(held)guard?.beginRestore();
  let written=0;
  for(const i of [1,0]){
    const r=ranges[i],info=archive.meta.parts[i],data=archive.parts[i];
    for(let pos=0;pos<r.length;pos+=blockSize){
      const size=Math.min(blockSize,r.length-pos),at=r.at+pos;
      const block=data.subarray(pos,pos+size);
      if(retry || !block.every((value,j)=>value===current.parts[i][pos+j])){
        guard?.beginRestore();
        if(protectedBuild && !held){
          await writeGuard(new Uint8Array(4096),"620f0b67a91f7f74151bc5be745b7110");
          held=true;
        }
        await loader.writeFlash({eraseAll:false,compress:true,flashMode:"keep",flashFreq:"keep",flashSize:"keep",
          fileArray:[{address:at,data:block}]});
        written++;
      }
      progress("Restoring "+r.name,(pos+size)/r.length);
    }
    const readback=await readRegion(loader,r,(name,p)=>progress("Verifying restored "+name,p));
    if(await digest(readback)!==info.sha)throw Error("Restored "+r.name+" failed verification.");
  }
  if(held)await writeGuard(erased,erasedHash);
  guard?.finishRestore();
  return written;
}
