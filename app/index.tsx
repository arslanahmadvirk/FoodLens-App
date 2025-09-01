// index.js
import { Redirect } from "expo-router";
import "expo-router/entry";
import "../global.css";

export default function Index() {
  // as soon as the app lands at “/”, send it to /welcome
  return <Redirect href="/(onboard)/welcome" />;
}
