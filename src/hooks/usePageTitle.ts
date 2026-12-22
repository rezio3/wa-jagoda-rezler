import { useEffect } from "react";

const SITE_NAME = "Jagoda Rezler – wirtualna asystentka";

export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [title]);
};
