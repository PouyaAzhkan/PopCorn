import React, { useEffect, useRef } from "react";
import { useKeyboardKey } from "../../../hooks/useKeyboardKey";
// هست به خاطر همین ما کارنت میزنیم که مقادیر درون اون رو بگیریم یعنی همونایی که میخوایم و دلیل اینکه فکوس مینویسیم اینه که در المنتی که توسط پراپرتی رف بهش وصل شده تمرکز کامل کنه { current: ... } دلیل اینکه ما در یوز رف کانرنت میزنم اینکه یوز رف همیشه خروجی که میده
const SearchInput = ({ query, setQuery }) => {
  const inputElement = useRef(null);

  useKeyboardKey("Delete", () => {
    if (document.activeElement === inputElement.current) return;
    inputElement.current.focus();
    setQuery("");
  });

  return (
    <input
      className="search"
      type="text"
      placeholder="Search Movie..."
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      ref={inputElement}
    />
  );
};

export { SearchInput };
