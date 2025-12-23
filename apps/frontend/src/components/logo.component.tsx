import { useDarkMode } from "@hooks";
import * as React from "react";
import { Image } from "./image.component";

export const Logo = () => {
  return <Image src="/theme/logo.png" alt="kreatr" width={32} height={32} />;
};
