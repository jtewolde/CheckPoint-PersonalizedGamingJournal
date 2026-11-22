import { Metadata } from "next";
import Sessions from "./sessionsPage";

// Set the page title for Journal page
export const metadata: Metadata = {
  title: "Sessions | CheckPoint",
};

export default function Page() {
  return <Sessions />;
}
