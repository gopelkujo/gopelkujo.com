import type { Contribution } from "../types";
import stackoverflowLogo from "../../../assets/images/logos/stackoverflow.png";
import githubLogo from "../../../assets/images/logos/github.svg";

export const CONTRIBUTIONS: Contribution[] = [
  {
    title: "Stackoverflow",
    description:
      "Stack Overflow is best known for its public Q&A platform, which attracts millions of visitors every month who come to ask questions, learn, and share technical knowledge.",
    url: "https://stackoverflow.com/users/12566347/gopelkujo",
    logo: stackoverflowLogo,
    highlights: [
      {
        title: "More than 700++ reputation",
        description:
          "Actively answers for questions on stackoverflow. And due to over 500 reputaion, i have side quest that review other use question/answer for give some feedback, such as what question/answer that can be improved or if the question/answer not easly can be understood by other user i can give a feedback that how the question/answer can be more easly understood by other.",
      },
      {
        title: "50+ Answer and question",
        description:
          "Most answer and question are in flutter section, but does not close for other parts of discussion.",
      },
    ],
  },
  {
    title: "Github",
    description:
      "GitHub is a proprietary developer platform that allows developers to create, store, manage, and share their code. It uses Git to provide distributed version control. It is commonly used to host open source software development projects.",
    url: "https://github.com/gopelkujo",
    logo: githubLogo,
    highlights: [
      {
        title: "Open issue on open source project",
        description:
          "Most project that i had openned the issue are open source project that i used in my project. If the project that i had opened an issue doesn't mantained anymore, and my project needed so much, then i fork the repo and fix it by myself for my project.",
      },
      {
        title: "Contribute on open source project",
        description:
          "I contributed to some open source project that related with my expertise as a frontend developer such as npm package (npmjs.com) and flutter package (pub.dev).",
      },
    ],
  },
];
