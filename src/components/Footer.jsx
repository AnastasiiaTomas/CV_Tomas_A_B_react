import { useEffect, useState } from "react";

function Footer() {

    const [browser, setBrowser] = useState("");
    const [platform, setPlatform] = useState("");
    const [language, setLanguage] = useState("");

    useEffect(() => {
        const userAgent = navigator.userAgent;
        const userPlatform = navigator.platform;
        const userLanguage = navigator.language;

    // Зберігаємо інформацію
        localStorage.setItem("browser", userAgent);
        localStorage.setItem("platform", userPlatform);
        localStorage.setItem("language", userLanguage);

        setBrowser(localStorage.getItem("browser"));
        setPlatform(localStorage.getItem("platform"))
        setLanguage(localStorage.getItem("language"))

  }, []);

  return (
    <footer className="mt-10 border-t border-[#4c7c3a] pt-4 text-sm">

      <h3 className="text-[#4c7c3a] font-semibold mb-2">LocalStorage Information</h3>

      <p><b>Browser:</b> {browser}</p>
      <p><b>Platform:</b>{platform}</p>
      <p><b>Language:</b>{language}</p>

    </footer>
  );
}

export default Footer;