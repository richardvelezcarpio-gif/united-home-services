import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageHead } from "../seo";

export default function PageSeo({ language }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, tags } = pageHead(pathname, language);
    document.title = title;
    document.documentElement.lang = language;
    document.head.querySelectorAll("[data-seo]").forEach((element) => element.remove());

    for (const [name, attributes, content] of tags) {
      const element = document.createElement(name);
      element.setAttribute("data-seo", "");
      for (const [attribute, value] of Object.entries(attributes)) {
        element.setAttribute(attribute, value);
      }
      if (content) element.textContent = content;
      document.head.append(element);
    }
  }, [pathname, language]);

  return null;
}
